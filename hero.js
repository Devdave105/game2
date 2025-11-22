// hero.js

// Select the CTA button
const ctaBtn = document.getElementById('ctaBtn');

// Add click event (placeholder for scrolling to game section)
ctaBtn.addEventListener('click', () => {
    // For now, alert. Later, we can scroll to the game section
    alert('Scroll to the game section');
});
const canvas = document.getElementById('platformerCanvas');
const ctx = canvas.getContext('2d');
const loader = document.getElementById('platformer-loader');
const restartBtn = document.getElementById('platformer-restart');
const scoreDisplay = document.getElementById('platformer-score');

canvas.width = 300;
canvas.height = 400;

let player = { x: 150, y: 350, width: 30, height: 30, dy: 0 };
let platforms = [];
let gravity = 0.5;
let jumpPower = -10;
let score = 0;
let gameOver = false;

// Lazy load
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.style.display = 'none';
        startGame();
    }, 1500);
});

// Start game
function startGame() {
    platforms = [];
    score = 0;
    gameOver = false;
    player.y = 350;
    player.dy = 0;
    scoreDisplay.textContent = `Score: ${score}`;
    restartBtn.style.display = 'none';
    createInitialPlatforms();
    requestAnimationFrame(gameLoop);
}

// Create initial platforms
function createInitialPlatforms() {
    platforms.push({ x: 100, y: 380, width: 100, height: 10 });
    for(let i=0; i<5; i++){
        const x = Math.random()*200;
        const y = 300 - i*60;
        platforms.push({ x: x, y: y, width: 100, height: 10 });
    }
}

// Draw game
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw player
    ctx.fillStyle = '#ff4d4d';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Draw platforms
    ctx.fillStyle = '#00ffcc';
    platforms.forEach(p => ctx.fillRect(p.x, p.y, p.width, p.height));
}

// Update game
function update() {
    if(gameOver) return;

    // Gravity
    player.dy += gravity;
    player.y += player.dy;

    // Collision with platforms
    platforms.forEach(p => {
        if(player.x + player.width > p.x && player.x < p.x + p.width &&
           player.y + player.height > p.y && player.y + player.height < p.y + p.height + player.dy &&
           player.dy > 0){
            player.dy = jumpPower;
            score++;
            scoreDisplay.textContent = `Score: ${score}`;
        }
    });

    // Scroll platforms down if player goes up
    if(player.y < 200){
        const diff = 200 - player.y;
        player.y = 200;
        platforms.forEach(p => p.y += diff);
    }

    // Remove platforms off screen and add new ones
    platforms = platforms.filter(p => p.y < canvas.height);
    while(platforms.length < 6){
        const x = Math.random() * 200;
        const y = platforms[0].y - 60;
        platforms.unshift({ x: x, y: y, width: 100, height: 10 });
    }

    // Game over
    if(player.y > canvas.height){
        gameOver = true;
        restartBtn.style.display = 'block';
    }
}

// Game loop
function gameLoop() {
    draw();
    update();
    if(!gameOver) requestAnimationFrame(gameLoop);
}

// Controls
canvas.addEventListener('touchmove', e => {
    const touchX = e.touches[0].clientX - canvas.getBoundingClientRect().left;
    player.x = touchX - player.width/2;
});

// Restart
restartBtn.addEventListener('click', startGame);
const gun = document.getElementById('gun');

let angle = 0;

// Auto rotate
function rotateGun() {
    angle += 0.5; // slow rotation
    gun.style.transform = `rotate(${angle}deg)`;
    requestAnimationFrame(rotateGun);
}

rotateGun();

// Optional: rotate towards mouse/touch
gun.parentElement.addEventListener('mousemove', e => {
    const rect = gun.parentElement.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width/2;
    const mouseY = e.clientY - rect.top - rect.height/2;
    const a = Math.atan2(mouseY, mouseX);
    gun.style.transform = `rotate(${a}rad)`;
});
