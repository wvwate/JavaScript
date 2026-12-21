/*життевий цикл (програми) - послідовність етапів, що їх
проходить программа протягом роботи: від початку(старту)
до завершення.
Формування сторінки у браузері проходить декілька етапів:
завантаженя, виконання HTML, побудова проеставлення(
розрахунок кординат всіх елементів). Особливость ще й 
у тому,що скрипти виконується у тому порядку, в якому
вони зазначені в HTML. Зокрема, якщо скрипт знаходиться
До того, як інший елемент, цей скрипт "не бачить" цього
елемента. Тому 
а) скрипти розміщюють у самому кінці, перед закриттям </body>
б) звертення до елементів починають тоді, коли подається
подія життевого циклу про готовність вього документу */

document.addEventListener('DOMContentLoaded', function(){
/* В обробнику даної події доступні всі елементи сторінки,
незалежно від порядку їх оголошення. */
     moveGates();
})
let gatesLeft = 450;
let gatesVelocity = 2;

function moveGates() {
gatesLeft += gatesVelocity;
if(gatesLeft >= 890 || gatesLeft <= 10){
    gatesVelocity = -gatesVelocity
}
/*прямий доступ до елементів по ID вважається ненадійним
рекомендується здійснювати пошук і перевірку */
const gate = document.getElementById ('gates')
if(!gate){
    alert("id='gates'  not found");
    return;
}
     gate.style['margin-left'] = gatesLeft + 'px';
     gate.style['margin-left'] =Math.abs(gatesLeft - 400) * 5 +'px';
     gate.innerText = `${gate.offsetLeft}; ${gate.offsetTop}`;
     setTimeout(moveGates, 20);
}
 document.addEventListener('keydown', function(e) {
    if(ballTop == 400) moveBall();
    
    else if (e.keyCode == 13){
    ballVeocity = 2;
    moveBall();
        
    }
    if(e.keyCode == 32) {
        ballVeocity = 4                                                ;
    moveBall();
    }
 });

 let ballTop = 400;
 let ballVeocity = 2;

 function moveBall(){
    ballTop -= ballVeocity;
    if( ballTop < 0 ) {/* */
    if(gatesLeft < 500 && gatesLeft > 400){
            alert("GOOOOL");
            
        }
        else {
            alert("MISS");
            
        }
        ballTop = 400;
    }
 else {
const  ball = document.getElementById ('ball')
if(!ball){
    alert("id='ball'  not found");
    return;
}
     ball.style['margin-top'] = ballTop + 'px';
     setTimeout(moveBall, 10);
}
}