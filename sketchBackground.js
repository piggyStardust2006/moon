let stars = [];
let numStars = 1000;

//Both functions go inside of 'setup()'
function initStars() {
  for (let i = 0; i < numStars; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 3)
    });
  }
}

function drawStars() {
  fill(255);
  noStroke();
  for (let star of stars) {
    circle(star.x, star.y, star.size);
  }
}
