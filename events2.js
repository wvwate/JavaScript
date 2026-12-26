/* Життєвий цикл (програми) - послідовність етапів, що їх
проходить програма протягом роботи: від початку (старту) 
до завершення.
Формування сторінки у браузері проходить декілька етапів:
завантаження, виконання HTML, побудова представлення (
розрахунок координат всіх елементів). Особливість ще й 
у тому, що скрипти виконуються у тому порядку, в якому 
вони зазначені в HTML. Зокрема, якщо скрипт знаходиться
ДО того, як інший елемент, цей скрипт "не бачить" цього
елемента. Тому
а) скрипти розміщують у самому кінці, перед закриттям </body>
б) звернення до елементів починають тоді, коли подається
   подія життєвого циклу про готовність всього документу */ 
 
document.addEventListener('DOMContentLoaded', function() {
    /* В обробнику даної події доступні всі елементи сторінки,
    незалежно від порядку їх оголошення.  */
    createStats();
    createMetrics();
    moveGates();
});
 
let gatesLeft = 450;
let gatesVelocity = 2;
 
function moveGates() {
    gatesLeft += gatesVelocity;
    if( gatesLeft >= 890 || gatesLeft <= 10 ) {
        gatesVelocity = -gatesVelocity;
    }
    // прямий доступ до елементів по id вважається ненадійним
    // рекомендується здійснювати пошук і перевірку
    const gate = document.getElementById('gates');
    if(!gate) {
        alert("id='gates' not found");
        return;
    }
    gate.style['margin-left'] = gatesLeft + 'px';
    gate.style['margin-top'] = Math.sqrt( Math.abs(gatesLeft - 400) ) * 5 + 10 + 'px';
    gate.innerText = `${gate.offsetLeft}; ${gate.offsetTop}`;
    showMetrics(gate);
    setTimeout(moveGates, 20);
}
 
/* ---------- Метрики елемента gates ---------- */
 
const metricNames = [
    'offsetLeft', 'offsetTop', 'offsetWidth', 'offsetHeight',
    'clientLeft', 'clientTop', 'clientWidth', 'clientHeight',
    'scrollLeft', 'scrollTop', 'scrollWidth', 'scrollHeight'
];
 
// окремий блок поза "полем" гри
function createMetrics() {
    const block = document.createElement('div');
    block.id = 'metrics';
    block.style.cssText = 'position: fixed; right: 10px; bottom: 10px; ' +
        'padding: 10px; border: 1px solid black; background: white; ' +
        'color: black; font-family: monospace;';
    document.body.appendChild(block);
}
 
function showMetrics(element) {
    const block = document.getElementById('metrics');
    if(!block) {
        alert("id='metrics' not found");
        return;
    }
    block.innerText = metricNames
        .map(name => `${name} = ${element[name]}`)
        .join('\n');
}
 
/* ---------- Статистика ---------- */
 
// окремий лічильник для кожної "сили" удару
const stats = {
    weak:   { name: 'Слабкий (пробіл)', hits: 0, misses: 0 },
    strong: { name: 'Сильний (Enter)',  hits: 0, misses: 0 }
};
 
// сила поточного удару: 'weak' або 'strong'
let shotType = 'weak';
 
// створюємо блок статистики, щоб не змінювати HTML
function createStats() {
    const block = document.createElement('div');
    block.id = 'stats';
    block.style.cssText = 'position: fixed; left: 10px; bottom: 10px; ' +
        'padding: 10px; border: 1px solid black; background: white; ' +
        'color: black; font-family: sans-serif;';
    document.body.appendChild(block);
    showStats();
}
 
// рядок статистики: спроби, влучання, промахи, відсоток
function statsLine(name, hits, misses) {
    const total = hits + misses;
    const percent = total > 0 ? Math.round(hits / total * 100) : 0;
    return `${name}: спроб ${total}, влучань ${hits}, ` +
           `промахів ${misses}, точність ${percent}%`;
}
 
function showStats() {
    const block = document.getElementById('stats');
    if(!block) {
        alert("id='stats' not found");
        return;
    }
    const weak = stats.weak;
    const strong = stats.strong;
    block.innerText = [
        statsLine('Всього', weak.hits + strong.hits, weak.misses + strong.misses),
        statsLine(weak.name, weak.hits, weak.misses),
        statsLine(strong.name, strong.hits, strong.misses)
    ].join('\n');
}
 
/* ---------- М'яч ---------- */
 
let ballTop = 400;
let ballVelocity = 2;
 
document.addEventListener('keydown', function(e) {
    if(ballTop == 400) {
        if(e.keyCode == 32) {  // натиснено пробіл
            e.preventDefault();  // щоб сторінка не прокручувалась
            shotType = 'weak';
            ballVelocity = 2;
            moveBall();
        }
        else if(e.keyCode == 13) {  // натиснено Enter
            shotType = 'strong';
            ballVelocity = 4;
            moveBall();
        }
    }
});
 
function moveBall() {
    const ball = document.getElementById('ball');
    if(!ball) {
        alert("id='ball' not found");
        return;
    }
    ballTop -= ballVelocity;
    if( ballTop < 0 ) {  // Висота контакту з воротами
        const isGoal = gatesLeft < 500 && gatesLeft > 400;
        if(isGoal) {
            stats[shotType].hits += 1;
        }
        else {
            stats[shotType].misses += 1;
        }
        showStats();
        ballTop = 400;
        ball.style['margin-top'] = ballTop + 'px';
        alert(isGoal ? "GOOOL" : "LOOOSE");
    }
    else {
        ball.style['margin-top'] = ballTop + 'px';
        setTimeout(moveBall, 20);
    }
}
 
/*
Д.З. До гри "влуч у ворота" додати статистику 
спроб: кількість влучань, кількість промахів
* розширити статистику на різні "сили" ударів
*/