const foods = [
  { name: "Salad", calories: 150, type: "vegan", rating: 5 },
  { name: "Pizza", calories: 800, type: "junk", rating: 3 },
  { name: "Smoothie", calories: 250, type: "vegan", rating: 4 },
  { name: "Burger", calories: 950, type: "junk", rating: 2 },
  { name: "Rice & Beans", calories: 400, type: "vegan", rating: 5 },
  { name: "Sushi", calories: 300, type: "healthy", rating: 4 },
  { name: "Grilled Chicken", calories: 450, type: "healthy", rating: 5 },
  { name: "French Fries", calories: 600, type: "junk", rating: 2 },
  { name: "Avocado Toast", calories: 350, type: "vegan", rating: 4 },
  { name: "Steak", calories: 700, type: "healthy", rating: 4 },
  { name: "Chocolate Cake", calories: 900, type: "junk", rating: 3 },
  { name: "Quinoa Bowl", calories: 280, type: "vegan", rating: 5 },
];

const tips = [
  "💡 Tip: Eating more veggies can boost your energy!",
  "💡 Tip: Stay hydrated — water is key to health.",
  "💡 Tip: Balance is better than restriction.",
  "💡 Tip: Fruits make a great natural dessert.",
  "💡 Tip: Portion control is just as important as food choice.",
];

const menu = document.getElementById("menu");
const allBtn = document.querySelector(".all");
const healthyBtn = document.querySelector(".healthy");
const veganBtn = document.querySelector(".vegan");
const surpriseBtn = document.querySelector(".surprise");
const searchInput = document.getElementById("search");
const tipBox = document.getElementById("tip");

function renderMenu(items) {
  menu.innerHTML = "";
  if (items.length === 0) {
    menu.innerHTML = `<div class="empty-state">😢 No foods match your search!</div>`;
    return;
  }
  items.map((food) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
            <div class="food-name">${food.name}</div>
            <div class="calories ${food.calories < 500 ? "low" : "high"}">
              ${food.calories} cal
            </div>
            <div class="type">${food.type}</div>
            <div class="rating">${"⭐".repeat(food.rating)}</div>
          `;
    menu.appendChild(card);
  });
}

function showAll() {
  renderMenu(foods);
  showRandomTip();
}
function showHealthy() {
  const healthyFoods = foods.filter((food) => food.calories < 500);
  renderMenu(healthyFoods);
  showRandomTip();
}
function showVegan() {
  const veganFoods = foods.filter((food) => food.type === "vegan");
  renderMenu(veganFoods);
  showRandomTip();
}
function surpriseMe() {
  const randomFood = foods[Math.floor(Math.random() * foods.length)];
  renderMenu([randomFood]);
  tipBox.textContent = `🎉 Surprise pick: ${randomFood.name} is a great choice!`;
}
function searchFoods(e) {
  const term = e.target.value.toLowerCase();
  const filtered = foods.filter((food) =>
    food.name.toLowerCase().includes(term)
  );
  renderMenu(filtered);
}
function showRandomTip() {
  const tip = tips[Math.floor(Math.random() * tips.length)];
  tipBox.textContent = tip;
}

// Event Listeners
allBtn.addEventListener("click", showAll);
healthyBtn.addEventListener("click", showHealthy);
veganBtn.addEventListener("click", showVegan);
surpriseBtn.addEventListener("click", surpriseMe);
searchInput.addEventListener("input", searchFoods);

// Initial render
showAll();
