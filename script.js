let title = document.getElementById("title")
let text = document.getElementById("text")
let container = document.getElementById("container")

const button_change_text = document.getElementById("button_change_text");
const button_change_color = document.getElementById("button_change_color");
const button_hide_text = document.getElementById("button_hide_text");





button_change_text.addEventListener("click", () => {
//   text.textContent = 'Медерова 161а +996 559 916 001 +996 705 916 001 tsi@auca.kg'
  text.innerHTML = 'Медерова 161а<br>+996 559 916 001<br>+996 705 916 001<br>tsi@auca.kg';

});

button_change_color.addEventListener("click", () => {
  text.style.color = "blue"
});

button_hide_text.addEventListener("click", () => {
  text.style.visibility = 'hidden'
});
