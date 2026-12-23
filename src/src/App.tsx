import { useCallback, useState } from "react";
import Alert from "@mui/material/Alert";
import Container from "@mui/material/Container";
import { styled } from "@mui/material/styles";
import { About } from "./components/About";
import { Examples } from "./components/Examples";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { RecipeSkeleton } from "./components/RecipeSkeleton";
import { RecipeView } from "./components/RecipeView";
import { SearchBar } from "./components/SearchBar";
import { EXAMPLES } from "./constants/examples";
import { useRecipe } from "./hooks/useRecipe";
import { DEFAULT_SERVINGS } from "./lib/recipe";

const Intro = styled("section", { shouldForwardProp: (prop) => prop !== "landing" })<{ landing: boolean }>(
  ({ theme, landing }) => ({
    display: "grid",
    gap: theme.spacing(3),
    padding: theme.spacing(4, 0),
    [theme.breakpoints.up("md")]: { padding: theme.spacing(landing ? 7 : 4, 0, 6) },
  }),
);

function App() {
  const [query, setQuery] = useState("");
  const [servings, setServings] = useState(DEFAULT_SERVINGS);
  const [aboutOpen, setAboutOpen] = useState(false);
  const { recipe, recipeId, loading, error, load } = useRecipe();

  const openAbout = useCallback(() => setAboutOpen(true), []);
  const closeAbout = useCallback(() => setAboutOpen(false), []);
  const cookExample = useCallback(
    (example: string) => {
      setQuery(example);
      void load(example, servings);
    },
    [load, servings],
  );

  const showLanding = !recipe && !loading;

  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 4 } }}>
      <Header onAbout={openAbout} />
      <main>
        <Intro landing={showLanding} className="fade-up">
          {showLanding && <Hero />}
          <SearchBar value={query} onChange={setQuery} onSubmit={() => void load(query, servings)} loading={loading} />
          {error && (
            <Alert severity="error" sx={{ maxWidth: 760 }}>
              {error}
            </Alert>
          )}
          {showLanding && <Examples examples={EXAMPLES} onSelect={cookExample} />}
        </Intro>

        {loading && <RecipeSkeleton />}
        {recipe && !loading && (
          <RecipeView key={recipeId} recipe={recipe} servings={servings} onServingsChange={setServings} />
        )}
      </main>
      <Footer />
      <About open={aboutOpen} onClose={closeAbout} />
    </Container>
  );
}

export default App;
