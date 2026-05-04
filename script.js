function openMenu() {
  document.getElementById("home").style.display = "none";
  document.getElementById("menu").classList.add("active");
}

function closeMenu() {
  document.getElementById("menu").classList.remove("active");
  document.getElementById("home").style.display = "flex";
}

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");
}

function openOffer(id) {
  document.querySelectorAll(".offer-box").forEach(box => {
    box.style.display = "none";
  });

  document.getElementById(id).style.display = "block";
}

function openFoodMenu(id) {
  document.querySelectorAll(".food-box").forEach(box => {
    box.style.display = "none";
  });

  document.getElementById(id).style.display = "block";
}
function toggleService(button) {
  const card = button.parentElement;
  card.classList.toggle("active");

  if (card.classList.contains("active")) {
    button.textContent = "დახურვა";
  } else {
    button.textContent = "ნახვა";
  }
}