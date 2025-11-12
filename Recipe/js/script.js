var recipeList = document.getElementById("recipeList");
var modalTitle = document.getElementById("modalTitle");
var modalImage = document.getElementById("modalImage");
var modalCuisine = document.getElementById("modalCuisine");
var modalDifficulty = document.getElementById("modalDifficulty");
var modalTimes = document.getElementById("modalTimes");
var modalIngredients = document.getElementById("modalIngredients");
var modalInstructions = document.getElementById("modalInstructions");

var recipeModal = new bootstrap.Modal(document.getElementById("recipeModal"));


function loadRecipes() {

  recipeList.innerHTML = "<h4 class='text-center py-4'>Loading...</h4>";

  fetch("https://dummyjson.com/recipes")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      showCards(data.recipes);
    })
    .catch(function (error) {
      recipeList.innerHTML = "<h4 class='text-danger'>⚠ Error Loading Data...</h4>";
    });
}


function showCards(recipes) {

  recipeList.innerHTML = "";

  for (var i = 0; i < recipes.length; i++) {
    var r = recipes[i];

    recipeList.innerHTML +=
      '<div class="col-md-4">' +
      '  <div class="card shadow-sm h-100">' +
      '    <img src="' + r.image + '" class="card-img-top">' +
      '    <div class="card-body d-flex flex-column">' +
      '      <h5 class="card-title">' + r.name + '</h5>' +
      '      <p class="small mb-2"><strong>' + r.cuisine + '</strong></p>' +
      '      <button class="btn btn-danger btn-sm mt-auto" onclick="viewRecipe(' + r.id + ')">View Details</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';
  }
}


function viewRecipe(id) {

  fetch("https://dummyjson.com/recipes/" + id)
    .then(function (response) {
      return response.json();
    })
    .then(function (r) {
      modalTitle.innerText = r.name;
      modalImage.src = r.image;
      modalCuisine.innerText = r.cuisine;
      modalDifficulty.innerText = r.difficulty;
      modalTimes.innerText = r.prepTimeMinutes + " / " + r.cookTimeMinutes + " / " + r.servings;

      modalIngredients.innerHTML = "";
      for (var i = 0; i < r.ingredients.length; i++) {
        modalIngredients.innerHTML += "<li>" + r.ingredients[i] + "</li>";
      }

      modalInstructions.innerHTML = "";
      for (var j = 0; j < r.instructions.length; j++) {
        modalInstructions.innerHTML += "<li>" + r.instructions[j] + "</li>";
      }

      recipeModal.show();
    });
}


loadRecipes();
