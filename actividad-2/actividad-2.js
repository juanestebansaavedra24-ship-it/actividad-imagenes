document.getElementById("estadio1").addEventListener("click", () => {
  document.body.style.backgroundImage = "url('img/MAMUT.jpeg')";
});

document.getElementById("estadio2").addEventListener("click", () => {
  document.body.style.backgroundImage = "url('img/ciclindro.jpg')";
});

let estadio3 = document.getElementById("estadio3");
estadio3.addEventListener("click", () => {
  document.body.style.backgroundImage = "url('img/beran.webp')";
  estadio3.style.backgroundColor = "blue";
});

let estadio4 = document.getElementById("estadio4");
estadio4.addEventListener("click", () => {
  document.body.style.backgroundImage = "url('img/bombo.jpg')";
  estadio4.style.backgroundColor = "red";
});