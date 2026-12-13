
//* get elements start 
const getMealBtn = document.getElementById("get-meal-btn");
const mealContiner = document.getElementById("meal");
const htmlBody = document.querySelector("body");
//! get elements end 


//* fetch the link start 
getMealBtn.addEventListener("click", () => {
    fetch('https://www.themealdb.com/api/json/v1/1/random.php')
    .then((res) => res.json())
    .then((res) => {createMeal(res.meals[0])});
    htmlBody.style.cssText = `flex-direction: column; justify-content: flex-start;  align-items: space-between`  
    
});
//! fetch the link end 


//* using and editing api data start 
function createMeal(meal) {
    
    const Ingredients = [];

    //* ================================================================================================================
    for (let i = 1; i <= 20; i++){ //todo-> pushes the data into an array and break when data are empty
        if (meal[`strIngredient${i}`]){
            Ingredients.push(`${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`)
        }else{
            break;
        }
    }
    //! ================================================================================================================

    //* ================================================================================================================
     //todo-> HTML elements declirenig and sprate the api data into the places
    mealContiner.innerHTML  = `
    <section>
        <div class="img-side">

            <img src="${meal.strMealThumb}" alt="meal image"/>

            <div class="info">
                <p>Category: <span>${meal.strCategory}</span></p>
                <p>Area: <span>${meal.strArea}</span></p>
                <p>Tags: <span>${meal.strTags}</span></p>
            </div>

            <div id="ingredient">
            
                <h1>Ingredients:</h1>
                <ul class="ul">
                    ${Ingredients.map(ingredient => `<li>${ingredient}</li>`).join("")} 
                </ul>

            </div>
        </div>

        <div class="text-side">
            <h2>${meal.strMeal}</h2>
            <p>${meal.strInstructions}</p>
        </div>

    </section>

    <div class="iframe-box"> 
    <h1>Video Recipe</h1>
    <iframe src="https://www.youtube.com/embed/${meal.strYoutube.slice(-11)}" frameborder="0"></iframe> 
    </div>
    `
    //! ================================================================================================================
}
//! using and editing api data end 

