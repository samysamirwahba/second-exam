let search_bar = document.querySelector("#search-input");
let categories_grid = document.getElementById("categories-grid");
let recipes_grid = document.getElementById("recipes-grid");
let search_input = document.getElementById("search-input");
let searchFiltersSection = document.getElementById("search-filters-section");
let mealCategoriesSection = document.getElementById("meal-categories-section");
let allRecipesSection = document.getElementById("all-recipes-section");
let mealDetailsSection = document.getElementById("meal-details");
let product_section = document.getElementById("products-section");
let food_section = document.getElementById("foodlog-section");
let navMealsBtn = document.getElementById("meal-button");
let navProductsBtn = document.getElementById("product-button");
let navFoodlogBtn = document.getElementById("food-button");
let allCategories = [];
let allProducts = [];
let allMeals = [];
let currentMeal = null;
let currentMealNutrition = null;



async function get_areas() {
  let response_areas = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/areas`,
  );
  let data_areas = await response_areas.json();
  displayAreas(data_areas);
}

function displayAreas(data) {
  let areas = data.results.slice(0, 10);

  let cartona = "";
  for (let i = 0; i < areas.length; i++) {
    let areaName = areas[i].name;
    cartona += `
      <button
        class="px-4 py-2  bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 focus:bg-emerald-600 focus:text-white  transition-all"
        data-area="${areaName}"
      >
        ${areaName}
      </button>
    `;
  }

  let placeholder = document.getElementById("egyptian-placeholder");
  placeholder.outerHTML = cartona;
}

async function get_category() {
  let response_category = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/categories`,
  );
  let data_category = await response_category.json();

  displayCategories(data_category);
  allCategories = data_category.results.map(cat => cat.name);
}

async function get_product(product) {

    let url = `https://nutriplan-api.vercel.app/api/products/search?q=${encodeURIComponent(product)}&page=1&limit=25`;

    let response_product = await fetch(url);


    let data_product = await response_product.json();
    console.log(data_product);

    displayProducts(data_product); 
    allProducts = data_product.results.map(prod => prod.name);
  
}

function displayProducts(data) {
  let products = data.results;

  let productsHTML = "";
  for (let i = 0; i < products.length; i++) {
    let p = products[i];
    let n = p.nutrients || {};

    productsHTML += `
      <div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-barcode="${p.barcode || ""}">
        <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
          <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" src="${p.image || "https://placehold.co/300x300?text=No+Image"}" alt="${p.name || ""}" loading="lazy" />

          <div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
            Nutri-Score ${p.nutritionGrade && p.nutritionGrade !== "unknown" ? p.nutritionGrade : "?"}
          </div>

          <div class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center" title="NOVA ${p.novaGroup || "?"}">
            ${p.novaGroup || "?"}
          </div>
        </div>

        <div class="p-4">
          <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">${p.brand || ""}</p>
          <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">${p.name || ""}</h3>

          <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
            <span><i class="fa-solid fa-fire mr-1"></i>${Math.round(n.calories || 0)} kcal/100g</span>
          </div>

          <div class="grid grid-cols-4 gap-1 text-center">
            <div class="bg-emerald-50 rounded p-1.5">
              <p class="text-xs font-bold text-emerald-700">${(n.protein || 0).toFixed(1)}g</p>
              <p class="text-[10px] text-gray-500">Protein</p>
            </div>
            <div class="bg-blue-50 rounded p-1.5">
              <p class="text-xs font-bold text-blue-700">${(n.carbs || 0).toFixed(1)}g</p>
              <p class="text-[10px] text-gray-500">Carbs</p>
            </div>
            <div class="bg-purple-50 rounded p-1.5">
              <p class="text-xs font-bold text-purple-700">${(n.fat || 0).toFixed(1)}g</p>
              <p class="text-[10px] text-gray-500">Fat</p>
            </div>
            <div class="bg-orange-50 rounded p-1.5">
              <p class="text-xs font-bold text-orange-700">${(n.sugar || 0).toFixed(1)}g</p>
              <p class="text-[10px] text-gray-500">Sugar</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("products-grid").innerHTML = productsHTML;

  let count = document.getElementById("products-count");
  if (count) {
    count.textContent = `Showing ${products.length} products`;
  }
}

let categoryIcons = {
  Beef: "fa-drumstick-bite",
  Chicken: "fa-drumstick-bite",
  Dessert: "fa-cake-candles",
  Lamb: "fa-drumstick-bite",
  Miscellaneous: "fa-bowl-rice",
  Pasta: "fa-bowl-food",
  Pork: "fa-bacon",
  Seafood: "fa-fish",
  Side: "fa-plate-wheat",
  Starter: "fa-utensils",
  Vegan: "fa-leaf",
  Vegetarian: "fa-seedling",
};

let categoryColors = {
  Beef: "from-red-400 to-red-500",
  Chicken: "from-yellow-400 to-orange-500",
  Dessert: "from-pink-400 to-pink-500",
  Lamb: "from-yellow-400 to-orange-500",
  Miscellaneous: "from-gray-400 to-gray-500",
  Pasta: "from-amber-400 to-amber-500",
  Pork: "from-red-400 to-red-500",
  Seafood: "from-blue-400 to-blue-500",
  Side: "from-green-400 to-green-500",
  Starter: "from-blue-400 to-blue-500",
  Vegan: "from-green-400 to-green-500",
  Vegetarian: "from-emerald-400 to-emerald-500",
};

function displayCategories(data) {
  let categories = data.results.slice(0, 12);

  let cartoona = "";
  for (let i = 0; i < categories.length; i++) {
    let catName = categories[i].name;
    let icon = categoryIcons[catName];
    let color = categoryColors[catName];

    cartoona += `
      <div
        class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
        data-category="${catName}"
      >
        <div class="flex items-center gap-2.5">
          <div class="text-white w-9 h-9 bg-gradient-to-br ${color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
           <i class="fa-solid ${icon}"></i>
          </div>
          <div>
            <h3 class="text-sm font-bold text-gray-900">${catName}</h3>
          </div>
        </div>
      </div>
    `;
  }

  let placeholder = document.getElementById("beef-placeholder");
  placeholder.outerHTML = cartoona;
}

async function getMealsByCategory(category = "beef") {
  let url = `https://nutriplan-api.vercel.app/api/meals/filter?page=1&limit=25`;
  if (category) {
    url += `&category=${encodeURIComponent(category)}`;
  }

  let response = await fetch(url);
  let data = await response.json();
  console.log(data);

  displayMeals(data);
}



function displayMeals(data) {
  let meals = data.results;
  allMeals = meals;
  let mealsHTML = "";
  for (let i = 0; i < meals.length; i++) {
    let meal = meals[i];

    mealsHTML += `
      <div
        class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
        data-meal-id="${meal.id}"
      >
        <div class="relative h-48 overflow-hidden">
          <img
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            src="${meal.thumbnail}"
            alt="${meal.name}"
            loading="lazy"
          />
          <div class="absolute bottom-3 left-3 flex gap-2">
            <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
              ${meal.category || ""}
            </span>
            <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
              ${meal.area || ""}
            </span>
          </div>
        </div>
        <div class="p-4">
          <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
            ${meal.name}
          </h3>
          <p class="text-xs text-gray-600 mb-3 line-clamp-2">Delicious recipe to try!</p>
          <div class="flex items-center justify-between text-xs">
            <span class="font-semibold text-gray-900">
              <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i> ${meal.category || ""}
            </span>
            <span class="font-semibold text-gray-500">
              <i class="fa-solid fa-globe text-blue-500 mr-1"></i> ${meal.area || ""}
            </span>
          </div>
        </div>
      </div>
    `;
  }

  recipes_grid.innerHTML = mealsHTML;

  let count = document.getElementById("recipes-count");
  if (count) {
    count.textContent = `Showing ${meals.length} recipes`;
  }
}

categories_grid.addEventListener("click", e => {
  let card = e.target.closest(".category-card");
  if (card && card.dataset.category) {
    getMealsByCategory(card.dataset.category);
  }
});

let searchTimeout;
search_bar.addEventListener("input", e => {
  clearTimeout(searchTimeout);
  let searchText = e.target.value.trim().toLowerCase();

  searchTimeout = setTimeout(() => {
    if (searchText === "") {
      getMealsByCategory();
      return;
    }

    let matched = allCategories.find(catName =>
      catName.toLowerCase().startsWith(searchText),
    );

    if (matched) {
      getMealsByCategory(matched);
    } else {
      recipes_grid.innerHTML = `<p class="col-span-full text-center text-gray-500">No matching category found.</p>`;
    }
  }, 400);
});

async function getMealsByArea(area = "") {
  let url = `https://nutriplan-api.vercel.app/api/meals/filter?page=1&limit=25`;
  if (area) {
    url += `&area=${encodeURIComponent(area)}`;
  }
  let response = await fetch(url);
  let data = await response.json();
  displayMeals(data);
}

recipes_area.addEventListener("click", e => {
  if (e.target.tagName !== "BUTTON") return;

  if (e.target.textContent.trim() === "All Recipes") {
    getMealsByCategory();
  } else if (e.target.dataset.area) {
    getMealsByArea(e.target.dataset.area);
  }
});

async function get_nutriation(recipeName, ingredientsArray) {
  try {
    let response_nutriation = await fetch(
      `https://nutriplan-api.vercel.app/api/nutrition/analyze`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "S26sXtQkmRh2cp6nHb81zWMfMrzPeaO7wtaIjQlp",
        },
        body: JSON.stringify({
          recipeName: recipeName,
          ingredients: ingredientsArray,
        }),
      },
    );

    if (!response_nutriation.ok) {
      throw new Error(`HTTP error: ${response_nutriation.status}`);
    }

    let data_nutriation = await response_nutriation.json();
    console.log(data_nutriation);
    return data_nutriation;
  } catch (error) {
    console.error("Failed to fetch nutrition data:", error);
  }
}

function displayHero(meal) {
  let heroCartoona = `
    <div class="relative h-80 md:h-96">
      <img
        src="${meal.thumbnail}"
        alt="${meal.name}"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      <div class="absolute bottom-0 left-0 right-0 p-8">
        <div class="flex items-center gap-3 mb-3">
          <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${meal.category || ""}</span>
          <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">${meal.area || ""}</span>
        </div>
        <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">${meal.name}</h1>
      </div>
    </div>
  `;

  document.getElementById("hero-container").innerHTML = heroCartoona;
}

function displayIngredients(meal) {
  let ingredientsCartoona = "";
  for (let i = 0; i < meal.ingredients.length; i++) {
    let ing = meal.ingredients[i];
    ingredientsCartoona += `
      <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
        <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
        <span class="text-gray-700">
          <span class="font-medium text-gray-900">${ing.measure || ""}</span> ${ing.ingredient || ing}
        </span>
      </div>
    `;
  }

  document.getElementById("ingredients-container").innerHTML =
    ingredientsCartoona;

  let ingCount = document.getElementById("ingredients-count");
  if (ingCount) {
    ingCount.textContent = `${meal.ingredients.length} items`;
  }
}

function displayInstructions(meal) {
  let instructionsCartoona = "";
  for (let i = 0; i < meal.instructions.length; i++) {
    instructionsCartoona += `
      <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
        <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
          ${i + 1}
        </div>
        <p class="text-gray-700 leading-relaxed pt-2">${meal.instructions[i]}</p>
      </div>
    `;
  }

  document.getElementById("instructions-container").innerHTML =
    instructionsCartoona;
}
async function showMealDetails(meal) {
  currentMeal = meal;
  displayHero(meal);
  displayIngredients(meal);
  displayInstructions(meal);

  let ingredientsStrings = meal.ingredients.map(ing =>
    `${ing.measure || ""} ${ing.ingredient || ing}`.trim(),
  );

  let nutritionResponse = await get_nutriation(meal.name, ingredientsStrings);
  if (nutritionResponse && nutritionResponse.success) {
    currentMealNutrition = nutritionResponse;
    displayNutrition(nutritionResponse);
  }
  let videoFrame = document.getElementById("video-frame");
  if (meal.youtube) {
    let videoId = meal.youtube.includes("v=")
      ? meal.youtube.split("v=")[1]
      : meal.youtube.split("/").pop();
    videoFrame.src = `https://www.youtube.com/embed/${videoId}`;
  } else {
    videoFrame.src = "";
  }

  searchFiltersSection.style.display = "none";
  mealCategoriesSection.style.display = "none";
  allRecipesSection.style.display = "none";
  mealDetailsSection.style.display = "block";

  window.scrollTo(0, 0);
}

function hideMealDetails() {
  searchFiltersSection.style.display = "block";
  mealCategoriesSection.style.display = "block";
  allRecipesSection.style.display = "block";

  mealDetailsSection.style.display = "none";
}

recipes_grid.addEventListener("click", e => {
  let card = e.target.closest(".recipe-card");
  if (card && card.dataset.mealId) {
    let meal = allMeals.find(m => String(m.id) === card.dataset.mealId);
    if (meal) {
      showMealDetails(meal);
    }
  }
});

document
  .getElementById("back-to-meals-btn")
  .addEventListener("click", hideMealDetails);

function displayNutrition(response) {
  let nutrition = response.data.perServing;
  let totals = response.data.totals;

  let proteinPercent = Math.min((nutrition.protein / 50) * 100, 100);
  let carbsPercent = Math.min((nutrition.carbs / 300) * 100, 100);
  let fatPercent = Math.min((nutrition.fat / 70) * 100, 100);
  let fiberPercent = Math.min((nutrition.fiber / 30) * 100, 100);
  let sugarPercent = Math.min((nutrition.sugar / 50) * 100, 100);

  let nutritionCartoona = `
    <p class="text-sm text-gray-500 mb-4">Per serving</p>

    <div class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
      <p class="text-sm text-gray-600">Calories per serving</p>
      <p class="text-4xl font-bold text-emerald-600">${nutrition.calories}</p>
      <p class="text-xs text-gray-500 mt-1">Total: ${totals.calories} cal</p>
    </div>

    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span class="text-gray-700">Protein</span>
        </div>
        <span class="font-bold text-gray-900">${nutrition.protein}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2">
        <div class="bg-emerald-500 h-2 rounded-full" style="width: ${proteinPercent}%"></div>
      </div>

      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-blue-500"></div>
          <span class="text-gray-700">Carbs</span>
        </div>
        <span class="font-bold text-gray-900">${nutrition.carbs}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2">
        <div class="bg-blue-500 h-2 rounded-full" style="width: ${carbsPercent}%"></div>
      </div>

      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-purple-500"></div>
          <span class="text-gray-700">Fat</span>
        </div>
        <span class="font-bold text-gray-900">${nutrition.fat}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2">
        <div class="bg-purple-500 h-2 rounded-full" style="width: ${fatPercent}%"></div>
      </div>

      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-orange-500"></div>
          <span class="text-gray-700">Fiber</span>
        </div>
        <span class="font-bold text-gray-900">${nutrition.fiber}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2">
        <div class="bg-orange-500 h-2 rounded-full" style="width: ${fiberPercent}%"></div>
      </div>

      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-pink-500"></div>
          <span class="text-gray-700">Sugar</span>
        </div>
        <span class="font-bold text-gray-900">${nutrition.sugar}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2">
        <div class="bg-pink-500 h-2 rounded-full" style="width: ${sugarPercent}%"></div>
      </div>
    </div>
  `;

  document.getElementById("nutrition-facts-container").innerHTML =
    nutritionCartoona;
}

let currentModalMeal = null;
let currentModalNutrition = null;
let currentServings = 1;

let logMealModal = document.getElementById("log-meal-modal");

document.getElementById("log-meal-btn").addEventListener("click", () => {
  if (!currentMealNutrition) return; 

  currentModalMeal = currentMeal; 
  currentModalNutrition = currentMealNutrition; 
  currentServings = 1;

  document.getElementById("modal-meal-thumb").src = currentModalMeal.thumbnail;
  document.getElementById("modal-meal-name").textContent = currentModalMeal.name;
  document.getElementById("servings-input").value = "1.0";

  updateModalPreview();

  logMealModal.style.display = "flex";
});

function updateModalPreview() {
  let per = currentModalNutrition.data.perServing;

  document.getElementById("modal-calories").textContent = Math.round(per.calories * currentServings);
  document.getElementById("modal-protein").textContent = `${Math.round(per.protein * currentServings)}g`;
  document.getElementById("modal-carbs").textContent = `${Math.round(per.carbs * currentServings)}g`;
  document.getElementById("modal-fat").textContent = `${Math.round(per.fat * currentServings)}g`;
}

document.getElementById("servings-plus").addEventListener("click", () => {
  currentServings = Math.round((currentServings + 0.5) * 10) / 10;
  document.getElementById("servings-input").value = currentServings.toFixed(1);
  updateModalPreview();
});

document.getElementById("servings-minus").addEventListener("click", () => {
  currentServings = Math.max(0.5, Math.round((currentServings - 0.5) * 10) / 10);
  document.getElementById("servings-input").value = currentServings.toFixed(1);
  updateModalPreview();
});

document.getElementById("modal-cancel-btn").addEventListener("click", () => {
  logMealModal.style.display = "none";
});

document.getElementById("modal-confirm-btn").addEventListener("click", () => {
  let per = currentModalNutrition.data.perServing;

  let logEntry = {
    id: Date.now(),
    mealId: currentModalMeal.id,
    name: currentModalMeal.name,
    thumbnail: currentModalMeal.thumbnail,
    servings: currentServings,
    calories: Math.round(per.calories * currentServings),
    protein: Math.round(per.protein * currentServings),
    carbs: Math.round(per.carbs * currentServings),
    fat: Math.round(per.fat * currentServings),
    date: new Date().toDateString(), 
  };

  saveLogEntry(logEntry);

  logMealModal.style.display = "none";
});

function saveLogEntry(entry) {
  let logs = JSON.parse(localStorage.getItem("foodLogs") || "[]");
  logs.push(entry);
  localStorage.setItem("foodLogs", JSON.stringify(logs));
}
function renderFoodLog() {
  let logs = JSON.parse(localStorage.getItem("foodLogs") || "[]");
  let today = new Date().toDateString();
  let todaysLogs = logs.filter(log => log.date === today);


  let totalCalories = todaysLogs.reduce((sum, l) => sum + l.calories, 0);
  let totalProtein = todaysLogs.reduce((sum, l) => sum + l.protein, 0);
  let totalCarbs = todaysLogs.reduce((sum, l) => sum + l.carbs, 0);
  let totalFat = todaysLogs.reduce((sum, l) => sum + l.fat, 0);

  
  updateProgressBar("calories", totalCalories, 2000, "kcal");
  updateProgressBar("protein", totalProtein, 50, 'g');
  updateProgressBar("carbs", totalCarbs, 250, 'g');
  updateProgressBar("fat", totalFat, 65, 'g');

  
  let listContainer = document.getElementById("logged-items-list");

  if (todaysLogs.length === 0) {
    listContainer.innerHTML = `
      <div class="text-center py-8 text-gray-500">
        <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
        <p class="font-medium">No meals logged today</p>
        <p class="text-sm">Add meals from the Meals page or scan products</p>
      </div>
    `;
  } else {
    let itemsCartoona = "";
    for (let i = 0; i < todaysLogs.length; i++) {
      let log = todaysLogs[i];
      itemsCartoona += `
        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
          <div class="flex items-center gap-3">
            <img src="${log.thumbnail}" class="w-10 h-10 rounded-lg object-cover" />
            <div>
              <p class="font-medium text-gray-900">${log.name}</p>
              <p class="text-xs text-gray-500">${log.servings} serving(s) · ${log.calories} cal</p>
            </div>
          </div>
        </div>
      `;
    }
    listContainer.innerHTML = itemsCartoona;
  }

  
  document.querySelector("#foodlog-today-section h4").textContent = `Logged Items (${todaysLogs.length})`;

  
  document.getElementById("clear-foodlog").style.display = todaysLogs.length > 0 ? "block" : "none";
}

function updateProgressBar(type, current, goal, unit) {  
  let percent = Math.min(Math.round((current / goal) * 100), 100);
  document.getElementById(`${type}-bar`).style.width = `${percent}%`;
  document.getElementById(`${type}-text`).textContent = `${current} / ${goal} ${unit}`;
}

document.getElementById("clear-foodlog").addEventListener("click", () => {
  if (confirm("Clear all logged meals for today?")) {
    localStorage.removeItem("foodLogs");
    renderFoodLog();
  }
});


let mealsPageSections = [
  searchFiltersSection,
  mealCategoriesSection,
  allRecipesSection,
];





function setActiveNav(activeBtn) {
  let allNavLinks = document.querySelectorAll(".nav-link");

  for (let i = 0; i < allNavLinks.length; i++) {
    allNavLinks[i].classList.remove("bg-emerald-50", "text-emerald-700");
    allNavLinks[i].classList.add("text-gray-600");

    let span = allNavLinks[i].querySelector("span");
    span.classList.remove("font-semibold");
    span.classList.add("font-medium");
  }

  activeBtn.classList.remove("text-gray-600");
  activeBtn.classList.add("bg-emerald-50", "text-emerald-700");

  let activeSpan = activeBtn.querySelector("span");
  activeSpan.classList.remove("font-medium");
  activeSpan.classList.add("font-semibold");
}


function showPage(pageName) {
  
  for (let i = 0; i < mealsPageSections.length; i++) {
    mealsPageSections[i].style.display = "none";
  }

  mealDetailsSection.style.display = "none";
  product_section.style.display = "none";
  food_section.style.display = "none";

  if (pageName === "home") {
    for (let i = 0; i < mealsPageSections.length; i++) {
      mealsPageSections[i].style.display = "block";
    }
    history.pushState({}, "", "/home");
    setActiveNav(navMealsBtn);
  } else if (pageName === "products") {
    product_section.style.display = "block";
    history.pushState({}, "", "/products");
    setActiveNav(navProductsBtn);
  } else if (pageName === "foodlog") {
    food_section.style.display = "block";
    renderFoodLog();
    history.pushState({}, "", "/foodlog");
    setActiveNav(navFoodlogBtn);
  }

  window.scrollTo(0, 0);
}


navMealsBtn.addEventListener("click", e => {
  e.preventDefault();
  showPage("home");
});

navProductsBtn.addEventListener("click", e => {
  e.preventDefault();
  showPage("products");
});

navFoodlogBtn.addEventListener("click", e => {
  e.preventDefault();
  showPage("foodlog");
});

window.addEventListener("popstate", () => {
  let path = window.location.pathname;
  if (path === "/products") {
    showPage("products");
  } else if (path === "/foodlog") {
    showPage("foodlog");
  } else {
    showPage("home");
  }
});

function initPage() {
  let path = window.location.pathname;
  if (path === "/products") {
    showPage("products");
  } else if (path === "/foodlog") {
    showPage("foodlog");
  } else {
    showPage("home");
  }
}

initPage();

function displayAll() {
  get_areas();
  get_category();
  getMealsByCategory();
  get_product();
}
displayAll();
