async function getDishes() {
  const dishref = document.getElementById("favDish");
  const favDish = dishref.value;
// we have to put "await" before every promises we use 
  const recipeApiRef = await fetch(
    `https://themealdb.com/api/json/v1/1/search.php?s=${favDish}`,
  );
  const recipeJSON = await recipeApiRef.json();

  const meals = recipeJSON.meals;
  console.log(recipeJSON);

  const mealsRef = document.getElementById("meals");

  meals.map((ml) => {
    console.log(ml);

    mealsRef.innerHTML =
      mealsRef.innerHTML +
      `
    <div>
      <img src="${ml.strMealThumb}" width="150" />
      <h2>${ml.strMeal}</h2>
    </div>
    `;
  });
}
// we have convert from syncrhonous to Asyncrhonous By using "async" before the function
