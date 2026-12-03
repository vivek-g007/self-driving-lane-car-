const canvas = document.getElementById("myCanvas");
canvas.width =250;

const ctx = canvas.getContext("2d");
const car = new Car(100, 200, 30, 50);
const Road = new road(canvas.width / 2, canvas.width * 0.9);
animate();

function animate() {
  car.update();

  canvas.height = window.innerHeight;
  Road.draw(ctx);
  car.draw(ctx);
  requestAnimationFrame(animate);
}
