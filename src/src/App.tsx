import { useMemo, useRef, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { fetchRecipe } from "./api/client";
import { About } from "./components/About";
import { Examples } from "./components/Examples";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Ingredients } from "./components/Ingredients";
import { Instructions } from "./components/Instructions";
import { Photo } from "./components/Photo";
import { RecipeMeta } from "./components/RecipeMeta";
import { RecipeSkeleton } from "./components/RecipeSkeleton";
import { SearchBar } from "./components/SearchBar";
import { ServingsSelector } from "./components/ServingsSelector";
import { VariantTabs } from "./components/VariantTabs";
import { EXAMPLES } from "./constants/examples";
import { scaleIngredients } from "./lib/quantity";
import { palette } from "./theme";
import type { Recipe, VariantKey } from "./types/recipe";

const ALL_VARIANTS: VariantKey[] = ["base", "meat", "vegan", "glutenFree"];
const DEFAULT_SERVINGS = 4;

const SectionTitle = ({ children }: { children: string }) => (
  <Typography variant="h3" component="h3" sx={{ mb: 2 }}>
    {children}
  </Typography>
);

function App() {
  const [query, setQuery] = useState("");
  const [servings, setServings] = useState(DEFAULT_SERVINGS);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [variant, setVariant] = useState<VariantKey>("base");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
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

  const showLanding = !recipe && !loading;

  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 4 } }}>
      <Header onAbout={() => setAboutOpen(true)} />

      <Box component="section" sx={{ pt: { xs: 4, md: showLanding ? 7 : 4 }, pb: { xs: 4, md: 6 } }}>
        <Box className="fade-up" sx={{ display: "grid", gap: 3 }}>
          {showLanding && (
            <>
              <Typography variant="h1" component="h1">
                What are we{" "}
                <Box component="span" sx={{ color: palette.red }}>
                  cooking
                </Box>{" "}
                tonight?
              </Typography>
              <Typography sx={{ fontSize: "1.2rem", color: "text.secondary", maxWidth: 560 }}>
                Name any dish. Get the full recipe, vegan and gluten-free swaps, and quantities that scale to your table.
              </Typography>
            </>
          )}
          <Box sx={{ maxWidth: 760 }}>
            <SearchBar value={query} onChange={setQuery} onSubmit={() => void loadRecipe(query)} loading={loading} />
          </Box>
          {error && (
            <Alert severity="error" variant="outlined" sx={{ borderRadius: 1, maxWidth: 760 }}>
              {error}
            </Alert>
          )}
        </Box>
        {showLanding && (
          <Box sx={{ mt: { xs: 6, md: 9 } }}>
            <Examples examples={EXAMPLES} onSelect={handleExample} />
          </Box>
        )}
      </Box>

      {loading && <RecipeSkeleton />}

      {recipe && !loading && (
        <Box component="article" className="fade-up">
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" }, gap: { xs: 4, md: 7 }, alignItems: "start" }}>
            <Box sx={{ position: { md: "sticky" }, top: { md: 24 } }}>
              <Photo alt={recipe.image.alt} prompt={recipe.image.prompt} />
            </Box>

            <Box sx={{ display: "grid", gap: 4 }}>
              <RecipeMeta recipe={recipe} />

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                  pb: 1,
                  borderBottom: `1px solid ${palette.line}`,
                }}
              >
                <VariantTabs variants={availableVariants} selected={activeVariant} onChange={setVariant} />
                <ServingsSelector servings={servings} onChange={setServings} />
              </Box>

              <Box>
                <SectionTitle>Ingredients</SectionTitle>
                <Ingredients ingredients={ingredients} />
              </Box>

              <Box>
                <SectionTitle>Method</SectionTitle>
                <Instructions steps={recipe.instructions} />
              </Box>
            </Box>
          </Box>
        </Box>
      )}

      <Footer />
      <About open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </Container>
  );
}

export default App;
