import { useMemo, useRef, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ThemeProvider } from "@mui/material/styles";
import { fetchRecipe } from "./api/client";
import { Header } from "./components/Header";
import { IngredientsTable } from "./components/IngredientsTable";
import { Instructions } from "./components/Instructions";
import { EmptyState } from "./components/EmptyState";
import { RecipeMeta } from "./components/RecipeMeta";
import { SearchBar } from "./components/SearchBar";
import { ServingsSelector } from "./components/ServingsSelector";
import { VariantTabs } from "./components/VariantTabs";
import { PageContainer } from "./components/PageContainer";
import { Section } from "./components/Section";
import { CardWrapper } from "./components/CardWrapper";
import { Footer } from "./components/Footer";
import { AppShell } from "./components/AppShell";
import { ImageCard } from "./components/ImageCard";
import { scaleIngredients } from "./lib/quantity";
import { theme } from "./theme";
import { EXAMPLES } from "./constants/examples";
import type { Recipe, VariantKey } from "./types/recipe";

import "./App.css";

const ALL_VARIANTS: VariantKey[] = ["base", "meat", "vegan", "glutenFree"];
const DEFAULT_SERVINGS = 4;

function App() {
  const [query, setQuery] = useState("");
  const [servings, setServings] = useState(DEFAULT_SERVINGS);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [variant, setVariant] = useState<VariantKey>("base");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [provider, setProvider] = useState<string | undefined>();
  const latestRequest = useRef(0);

  const availableVariants = useMemo<VariantKey[]>(
    () => (recipe ? ALL_VARIANTS.filter((key) => Boolean(recipe.variants[key])) : ["base"]),
    [recipe],
  );
  const activeVariant = availableVariants.includes(variant) ? variant : "base";

  const ingredients = useMemo(() => {
    if (!recipe) return [];
    const list = recipe.variants[activeVariant]?.ingredients ?? recipe.variants.base.ingredients;
    return scaleIngredients(list, recipe.servings ?? 1, servings);
  }, [recipe, activeVariant, servings]);

  const loadRecipe = async (name: string) => {
    const dish = name.trim();
    if (!dish) {
      setError("Please enter a dish to cook.");
      return;
    }

    const requestId = ++latestRequest.current;
    setLoading(true);
    setError(null);
    try {
      const response = await fetchRecipe(dish, servings);
      if (requestId !== latestRequest.current) return;
      setRecipe(response.data);
      setProvider(response.meta?.provider);
      setVariant("base");
    } catch (err) {
      if (requestId !== latestRequest.current) return;
      setError(err instanceof Error ? err.message : "Unable to generate recipe");
    } finally {
      if (requestId === latestRequest.current) setLoading(false);
    }
  };

  const handleExample = (example: string) => {
    setQuery(example);
    void loadRecipe(example);
  };

  return (
    <ThemeProvider theme={theme}>
      <AppShell footer={<Footer />}>
        <PageContainer>
          <Header provider={provider} />

          <Section>
            <Stack spacing={3}>
              <Box className="hero fade-in">
                <Typography variant="overline" color="text.secondary">
                  mise.
                </Typography>
                <Typography variant="h4">
                  From prompt to plate: name your dream dish.
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Type any dish, pick servings, and flip between variants.
                </Typography>
              </Box>

              <SearchBar
                value={query}
                onChange={setQuery}
                onSubmit={() => void loadRecipe(query)}
                loading={loading}
              />

              {loading && <LinearProgress />}
            </Stack>
          </Section>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {!recipe && !loading && !error && (
            <EmptyState examples={EXAMPLES} onExample={handleExample} />
          )}

          {recipe && (
            <>
              <Section>
                <CardWrapper>
                  <ImageCard alt={recipe.image.alt} prompt={recipe.image.prompt} />
                  <RecipeMeta recipe={recipe} />
                </CardWrapper>
              </Section>

              <Section>
                <ServingsSelector servings={servings} onChange={setServings} />
                <VariantTabs variants={availableVariants} selected={activeVariant} onChange={setVariant} />
                <IngredientsTable ingredients={ingredients} />
                <Instructions steps={recipe.instructions} />
              </Section>
            </>
          )}
        </PageContainer>
      </AppShell>
    </ThemeProvider>
  );
}

export default App;
