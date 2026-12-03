let canvas;
let xPos = 0;
let yPos = 0;
let easing = .05;

function setup() {
    canvas = createCanvas(windowWidth, windowHeight);
    canvas.position(0, 0);
    canvas.style('z-index', '-1');
    // background(225);
    }


function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    }

function draw() {

    clear();

      xPos = xPos + ((mouseX - xPos) * easing);
      yPos = yPos + ((mouseY - yPos) * easing);


    drawThing(xPos, yPos);
    // strokeWeight(0);
    // fill(random(200, 255), random(200, 255), random(200, 255));
    // ellipse(mouseX, mouseY, 30, 30);
    }

function mouseMoved() {
    drawThing(mouseX, mouseY);
    }

function drawThing(_x,_y) {
    // draw squares 
    fill(random(200, 255), random(200, 255), random(200, 255));
    rect(_x, _y, 30, 30);
    



    // strokeWeight(0);
    // fill(random(200, 255), random(200, 255), random(200, 255));
    // ellipse(_x, _y, 30, 30);
}