function RecipeIngredients({ ingredients }) {
    return (
        <>
            <h2>Ingredients</h2>
            <ul>
                {ingredients.map((item, id) => (
                    <li key={id}>{item}</li>
                ))}
            </ul>
        </>
    );
}

export default RecipeIngredients;