//цикл-лічильник -- відтворюється кількість разів
//     циклова зміна - та, що змінюється з кожим повтореням
//      |   початкове значення циклової змінної
//      |    |    циклова умова, доки вона істина, цикл повторюється
//      |    |      |    правило зміни (перерахунку) після кожного
//      |    |      |       |повторення: і++       - збільшення на 1
//      |    |      |       |            і--       - зменшення на 1
//      |    |      |       |            i += 2    - збільшення на 2
//      |    |      |       |            i /= 2    - удвічи менше з кожним повтором
for(let i = 0; i < 10; i++){//тіло циклу - блок, що повторюється 
    div1.innerHTML +=       //одне повторення - ітерація
    "<span>" +              //+= - оператор доповненя, з кожним
     i +                    //повтором величина div1.innerHML
     "</span>"              //збільшується на відповідний вираз
}                           //<span>0<span><span>1<span>

var n= Math.floor (Math.random() * 10);
console.log(n);
//створити у блоці div2 10 кнопок з відповідними номерами
for(let i = 0; i < 10; i++){ 
    div2.innerHTML += //"<button>" + i + "<buton>";
    `<button onclick="if(${i}==${n})alert('+');else alert('-')">${i}</button>`;
               
}  


function create(){
    var cnt = Number (input1.value);
    div3.innerHTML ="";
    for(let i = 0; i < cnt; i++){ 
    div3.innerHTML +=" --- ";//"\uf8ff"
    }
}
function table() {
    var n = Number(input1.value);
    div4.innerHTML = "";
    for(let i = 1; i <= 10; i++) {
        div4.innerHTML += `${n} x ${i} = ${n * i}<br>`;
    }
}