import { styled } from "@mui/material/styles";
import { formatAmount } from "../lib/quantity";
import type { Ingredient } from "../types/recipe";
import { RuledList } from "./RuledList";

const Amount = styled("span")({ fontWeight: 700, fontVariantNumeric: "tabular-nums" });

const Name = styled("span")({ "&::first-letter": { textTransform: "uppercase" } });

interface IngredientsProps {
  ingredients: Ingredient[];
}

export const Ingredients = ({ ingredients }: IngredientsProps) => (
  <RuledList aria-label="Ingredients" markerWidth={96}>
    {ingredients.map((ingredient, index) => (
      <li key={`${index}-${ingredient.name}`}>
        <Amount>{formatAmount(ingredient.quantity, ingredient.unit)}</Amount>
        <Name>{ingredient.name}</Name>
      </li>
    ))}
  </RuledList>
);
