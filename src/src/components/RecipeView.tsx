import { memo, useState } from "react";
import { styled } from "@mui/material/styles";
import { availableVariants, variantIngredients } from "../lib/recipe";
import { rules } from "../theme";
import type { Recipe, VariantKey } from "../types/recipe";
import { Ingredients } from "./Ingredients";
import { Instructions } from "./Instructions";
import { Photo } from "./Photo";
import { RecipeGrid } from "./RecipeGrid";
import { RecipeMeta } from "./RecipeMeta";
import { Section } from "./Section";
import { ServingsSelector } from "./ServingsSelector";
import { VariantTabs } from "./VariantTabs";

const PhotoColumn = styled("div")(({ theme }) => ({
  [theme.breakpoints.up("md")]: { position: "sticky", top: theme.spacing(3) },
}));

const Details = styled("div")(({ theme }) => ({ display: "grid", gap: theme.spacing(4) }));

const Toolbar = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(2),
  paddingBottom: theme.spacing(1),
  borderBottom: rules.hairline,
}));

interface RecipeViewProps {
  recipe: Recipe;
  servings: number;
  onServingsChange: (servings: number) => void;
}

/** Give it a new `key` per recipe so the selected variant resets. */
export const RecipeView = memo(function RecipeView({ recipe, servings, onServingsChange }: RecipeViewProps) {
  const [variant, setVariant] = useState<VariantKey>("base");

  return (
    <article className="fade-up">
      <RecipeGrid>
        <PhotoColumn>
          <Photo alt={recipe.image.alt} prompt={recipe.image.prompt} />
        </PhotoColumn>
        <Details>
          <RecipeMeta recipe={recipe} />
          <Toolbar>
            <VariantTabs variants={availableVariants(recipe)} selected={variant} onChange={setVariant} />
            <ServingsSelector servings={servings} onChange={onServingsChange} />
          </Toolbar>
          <Section title="Ingredients">
            <Ingredients ingredients={variantIngredients(recipe, variant, servings)} />
          </Section>
          <Section title="Method">
            <Instructions steps={recipe.instructions} />
          </Section>
        </Details>
      </RecipeGrid>
    </article>
  );
});
