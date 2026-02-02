//Ignore the first part I just decided to leave my prototype
//inside the finished product.

/*circLocX = 0;
circLocY = 0;



function setup() {
  windowWidth = window.innerWidth;
  windowHeight = window.innerHeight;

  createCanvas(windowWidth, windowHeight);

}

//void windowResized(); {
//  resizeCanvas(windowWidth, windowHeight);
//}

function draw() {
      if (keyCode === UP_ARROW){
      console.log("Up arrow is being pressed");
      circLocY--;
    } else if (keyCode === DOWN_ARROW){
      console.log("Down arrow is being pressed");
      circLocY++;
    } else if (keyCode === RIGHT_ARROW){
      console.log("Right arrow is being pressed");
      circLocX++;
    } else if (keyCode === LEFT_ARROW){
      console.log("Left arrow is being pressed");
      circLocX--;
    }

  
  ellipse(circLocX, circLocY, mouseX, mouseY);

}

function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
} */

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);
  //Initialize the background 'stars'
  initStars();
  //drawStars();
  //
  windowWidth = window.innerWidth;
  windowHeight = window.innerHeight;

}

circleDiam = 150;

function myOrigin() {
  widthOrigin = windowWidth/2;
  heightOrigin = windowHeight/2;
}

function mouseLoc() {
  //Mouse position according to the window size
  centeredMouseX = mouseX - windowWidth / 2;
  centeredMouseY = mouseY - windowHeight / 2;
}

function moon() {
  mouseLoc();
  myOrigin();
  fill(255, 255, 0);
  //ellipseMode(CENTER); #Optional point of origin
  circle(widthOrigin, heightOrigin, circleDiam);
}

function mask() {
  mouseLoc();
  myOrigin();
  fill(0, 0, 0);
  //ellipseMode(CENTER); #Optional point of origin
  circle(widthOrigin + centeredMouseX, heightOrigin, circleDiam + 2);
}


function draw() {
  drawStars();
  moon();
  push();
  mask();
  pop();
} 