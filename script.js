let p1, p2;
let p1Bullets = [];
let p2Bullets = [];
let p1Score = 0;
let p2Score = 0;
const winningScore = 10;
let gameOver = false;

function setup() {
    let canvas = createCanvas(windowWidth > 800 ? 800 : windowWidth - 20, 400);
    canvas.parent('game-container');
    p1 = new Player(50, height / 2, color(255, 50, 50), 1);
    p2 = new Player(width - 50, height / 2, color(50, 50, 255), 2);
}

function draw() {
    background(30);
    if (!gameOver) {
        p1.update();
        p1.display();
        p2.update();
        p2.display();
        handleBullets(p1Bullets, p2, 1);
        handleBullets(p2Bullets, p1, 2);
        drawScore();
        if (p1Score >= winningScore || p2Score >= winningScore) gameOver = true;
    } else {
        displayWinner();
    }
}

function keyPressed() {
    if (key === ' ') p1Bullets.push(new Bullet(p1.x, p1.y, 1));
    if (keyCode === ENTER) p2Bullets.push(new Bullet(p2.x, p2.y, -1));
}

function handleBullets(bullets, opponent, shooterId) {
    for (let i = bullets.length - 1; i >= 0; i--) {
        bullets[i].update();
        bullets[i].display();
        if (bullets[i].hits(opponent)) {
            if (shooterId === 1) p1Score++; else p2Score++;
            bullets.splice(i, 1);
            continue;
        }
        if (bullets[i].offscreen()) bullets.splice(i, 1);
    }
}

function drawScore() {
    fill(255);
    textSize(32);
    textAlign(CENTER);
    text(`${p1Score} : ${p2Score}`, width / 2, 40);
}

function displayWinner() {
    fill(255);
    textSize(48);
    textAlign(CENTER, CENTER);
    let winner = p1Score >= winningScore ? "Player 1 (RED)" : "Player 2 (BLUE)";
    text(winner + " WINS!", width / 2, height / 2);
    textSize(20);
    text("Reload to Restart", width / 2, height / 2 + 60);
}

class Player {
    constructor(x, y, col, id) {
        this.x = x; this.y = y; this.r = 20; this.color = col; this.id = id; this.speed = 5;
    }
    update() {
        if (this.id === 1) {
            if (keyIsDown(87)) this.y -= this.speed; if (keyIsDown(83)) this.y += this.speed;
            if (keyIsDown(65)) this.x -= this.speed; if (keyIsDown(68)) this.x += this.speed;
        } else {
            if (keyIsDown(UP_ARROW)) this.y -= this.speed; if (keyIsDown(DOWN_ARROW)) this.y += this.speed;
            if (keyIsDown(LEFT_ARROW)) this.x -= this.speed; if (keyIsDown(RIGHT_ARROW)) this.x += this.speed;
        }
        this.x = constrain(this.x, 0, width);
        this.y = constrain(this.y, 0, height);
    }
    display() { fill(this.color); ellipse(this.x, this.y, this.r * 2); }
}

class Bullet {
    constructor(x, y, dir) { this.x = x; this.y = y; this.dir = dir; this.speed = 8; this.r = 5; }
    update() { this.x += this.speed * this.dir; }
    display() { fill(255, 255, 0); ellipse(this.x, this.y, this.r * 2); }
    hits(target) { return dist(this.x, this.y, target.x, target.y) < this.r + target.r; }
    offscreen() { return this.x < 0 || this.x > width; }
}