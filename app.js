document.addEventListener('DOMContentLoaded', () => {
    const getBtn = document.getElementById('get-cocktail-btn');
    const btnText = getBtn.querySelector('.btn-text');
    const loader = document.getElementById('loader');
    const cocktailContent = document.getElementById('cocktail-content');
    const welcomeContent = document.getElementById('welcome-content');

    // DOM Elements to mutate
    const imgEl = document.getElementById('cocktail-image');
    const nameEl = document.getElementById('cocktail-name');
    const categoryEl = document.getElementById('cocktail-category');
    const ingredientsList = document.getElementById('cocktail-ingredients');
    const instructionsEl = document.getElementById('cocktail-instructions');

    async function fetchRandomCocktail() {
        try {
            // UI State: Loading
            loader.classList.remove('hidden');
            welcomeContent.classList.add('hidden');
            cocktailContent.classList.add('hidden');
            cocktailContent.classList.remove('fade-in');
            getBtn.disabled = true;
            btnText.textContent = "Mixing...";

            // API Call
            const response = await fetch('https://www.thecocktaildb.com/api/json/v1/1/random.php');
            if (!response.ok) throw new Error("Failed to fetch cocktail data");
            const data = await response.json();
            const cocktail = data.drinks[0];

            populateUI(cocktail);

        } catch (error) {
            console.error("Error fetching cocktail:", error);
            nameEl.textContent = "Oops! Spilled the drink.";
            instructionsEl.textContent = "Something went wrong while mixing your cocktail. Please try again.";
            
            // Show error state gracefully
            loader.classList.add('hidden');
            cocktailContent.classList.remove('hidden');
            cocktailContent.classList.add('fade-in');
        } finally {
            // Restore button
            getBtn.disabled = false;
            btnText.textContent = "Another Round";
        }
    }

    function populateUI(cocktail) {
        // Image preload handling
        const img = new Image();
        img.src = cocktail.strDrinkThumb;
        
        img.onload = () => {
            imgEl.src = img.src;
            imgEl.alt = cocktail.strDrink;
            
            // Populate texts
            nameEl.textContent = cocktail.strDrink;
            categoryEl.textContent = cocktail.strCategory;
            instructionsEl.textContent = cocktail.strInstructions;

            // Populate ingredients
            ingredientsList.innerHTML = '';
            for (let i = 1; i <= 15; i++) {
                const ingredient = cocktail[`strIngredient${i}`];
                const measure = cocktail[`strMeasure${i}`];

                if (ingredient && ingredient.trim() !== "") {
                    const li = document.createElement('li');
                    
                    const spanName = document.createElement('span');
                    spanName.textContent = ingredient;
                    li.appendChild(spanName);

                    if (measure && measure.trim() !== "") {
                        const spanMeasure = document.createElement('span');
                        spanMeasure.className = 'ingredient-measure';
                        spanMeasure.textContent = measure.trim();
                        li.appendChild(spanMeasure);
                    }

                    ingredientsList.appendChild(li);
                }
            }

            // UI State: Complete
            loader.classList.add('hidden');
            cocktailContent.classList.remove('hidden');
            
            // Trigger reflow for animation
            void cocktailContent.offsetWidth; 
            cocktailContent.classList.add('fade-in');
        };

        img.onerror = () => {
            // Fallback if image fails
            imgEl.src = '';
            imgEl.alt = "Image not found";
            loader.classList.add('hidden');
            cocktailContent.classList.remove('hidden');
        };
    }

    // Add event listener
    getBtn.addEventListener('click', fetchRandomCocktail);
});
