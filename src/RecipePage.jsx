import reactLogo from './assets/1.jpg'
import viteLogo from './assets/2.jpg'
import RecipeImages from "./RecipeImages.jsx";
import RecipeIngredients from "./RecipeIngredients.jsx";
import RecipeInstructions from "./RecipeInstructions.jsx";
import RecipeTitle from "./RecipeTitle.jsx";
import {useEffect, useState} from "react";


function RecipePage() { // recipe provided by AI
    const [joke, setJoke] = useState("");

    useEffect(() => {
        fetch("https://v2.jokeapi.dev/joke/Programming?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single")
            .then(res => res.json())
            .then(data => {
                setJoke(data.joke);
            })
        console.log()
    }, [])

    const recipe = {
        name: "One-Skillet Chicken Alfredo Pasta",
        ingredients: [
            "1½ lbs boneless skinless chicken breasts, cut into chunks",
            "Salt & pepper to taste",
            "2 tbsp unsalted butter",
            "1 tsp minced garlic",
            "4 cups chicken broth",
            "1 lb penne pasta",
            "1½ cups heavy cream",
            "1 cup Parmesan cheese, grated",
            "¼ cup chopped parsley (optional)"
        ],
        instructions: [
            "Season chicken with salt and pepper.",
            "In a large skillet, melt butter over medium-high heat, add chicken, cook until lightly browned.",
            "Remove chicken, add garlic to the skillet, toast briefly.",
            "Add chicken broth and pasta, cook until pasta is al dente.",
            "Lower heat, stir in cream and Parmesan until creamy.",
            "Return chicken to skillet, heat through.",
            "Garnish with parsley and serve.",
            joke
        ],
        images: [
            reactLogo,
            viteLogo
        ],
        source:
            "https://www.epicurious.com/recipes/food/views/one-skillet-chicken-alfredo-pasta"
    };

    return (
        <div style={{ fontFamily: "sans-serif", padding: "20px", maxWidth: "600px", margin: "auto" }}>
            <RecipeTitle name={recipe.name} />
            <RecipeImages images={recipe.images} name={recipe.name} />
            <RecipeIngredients ingredients={recipe.ingredients} />
            <RecipeInstructions instructions={recipe.instructions} />
        </div>
    );
}

export default RecipePage;
