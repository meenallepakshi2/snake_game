const canvas = document.getElementById("gameCanvas"); const ctx = 
canvas.getContext("2d"); 
canvas.width = 700; canvas.height = 500; 
const box = 20; 
let snake = [{ x: box * 2, y: box * 2 }]; 
let direction = "RIGHT"; let food = { x: Math.floor(Math.random() * 
(canvas.width / box)) * box,              y: Math.floor(Math.random() * 
(canvas.height / box)) * box }; let score = 0; 
document.addEventListener("keydown", event => {     if (event.key === "ArrowUp" 
&& direction !== "DOWN") direction = "UP";     else if (event.key === 
"ArrowDown" && direction !== "UP") direction = "DOWN";     else if (event.key 
=== "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";     else if 
(event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT"; 
}); 
function drawSnake() {     snake.forEach(part => {         ctx.fillStyle = 
"green"; 
        ctx.fillRect(part.x, part.y, box, box); 
    }); 
} 
function drawFood() { 
    ctx.fillStyle = "red"; 
    ctx.fillRect(food.x, food.y, box, box); 
} 
function checkCollision() {     let head = snake[0]; 
    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= 
canvas.height) {         alert("Game Over! Your score: " + 
score);         resetGame(); 
    } 
    for (let i = 1; i < snake.length; i++) { 
        if (head.x === snake[i].x && head.y === snake[i].y) 
{             alert("Game Over! Your score: " + 
score);             resetGame(); 
        } 
    } 
} 
function update() 
 { 
    let head = { ...snake[0] }; 
    if (direction === "UP") head.y -= box;     else if (direction === "DOWN") 
head.y += box;     else if (direction === "LEFT") head.x -= box;     else if 
(direction === "RIGHT") head.x += box; 
    if (head.x === food.x && head.y === food.y)  
{ 
        score++; 
        food = { x: Math.floor(Math.random() * (canvas.width / box)) * 
box,                  y: Math.floor(Math.random() * (canvas.height / box)) * 
box }; 
   } else  
{ 
        snake.pop(); 
    } 
    snake.unshift(head); 
    checkCollision(); 
} 
function resetGame()  
{ 
    snake = [{ x: box * 2, y: box * 2 }];     direction = "RIGHT"; 
    score = 0; 
    food = { x: Math.floor(Math.random() * (canvas.width / box)) * 
box,              y: Math.floor(Math.random() * (canvas.height / box)) * box }; 
} 
function gameLoop()  
{ 
    ctx.clearRect(0, 0, canvas.width, 
canvas.height);     drawFood();     drawSnake(); 
    update(); 
} setInterval(gameLoop, 100); 
fetch("http://127.0.0.1:5000/submit_score",  
{ 
    method: "POST", 
    headers: { "Content-Type": "application/json" },     body: JSON.stringify({ 
score: 10 }) 
}).then(response => response.json()).then(data => console.log(data)); 