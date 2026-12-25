/* життєвий цикл (програми) - послідовність етапів, що їх
проходить програма протягом роботи: від початку (старту) 
до завершення.
Формування сторінки у браузері проходить декілька етапів:
завантаження, виконання HTML, побудова представлення (
розрахунок координат всіх елементів).Особливість ще й у тому,
що скрипти виконуються у тому порядку, в якому
вони зазначені в HTML. Зокрема, якщо скрипт знаходиться до того, 
як інший елемент, цей скрипт "не бачить" цього
елемента.Тому 
а) скрипти розміщують у самому кінці, перед закриттям </body>
б) звернення до елементів починають тоді, коли подається 
подія життєвого циклу про готовність всього документу */

let attempts = 0;
let hits = 0;
let misses = 0;

document.addEventListener('DOMContentLoaded', function() {
    /*в обробнику даної події доступні всі елементи сторінки,
    незалежно від порядку їх оголошення. */
    moveGates();
});

let gatesLeft = 450;
let gatesVelocity = 2;

function moveGates () {
    gatesLeft += gatesVelocity;

    if( gatesLeft >= 890 || gatesLeft <=10 ){
        gatesVelocity  = -gatesVelocity;
    }

    // прямий доступ до елементів по id вважається ненадійними 
    // рекомендується здійснювати пошук та перевірку 
    const gate = document.getElementById('gates');

    if(!gate){
        alert("id='gates' not found");
        return;
    }

    gate.style['margin-left'] = gatesLeft + 'px';
    gate.style['margin-top'] = Math.sqrt(Math.abs(gatesLeft - 400)) * 5  + 10 + 'px';
    document.getElementById('gatesMetrics').innerText =
    'clientWidth = ' + gate.clientWidth +
    '\nclientHeight = ' + gate.clientHeight +
    '\nclientLeft = ' + gate.clientLeft +
    '\nclientTop = ' + gate.clientTop +
    '\noffsetWidth = ' + gate.offsetWidth +
    '\noffsetHeight = ' + gate.offsetHeight +
    '\noffsetLeft = ' + gate.offsetLeft +
    '\noffsetTop = ' + gate.offsetTop +
    '\nscrollWidth = ' + gate.scrollWidth +
    '\nscrollHeight = ' + gate.scrollHeight +
    '\nscrollLeft = ' + gate.scrollLeft +
    '\nscrollTop = ' + gate.scrollTop;
    gate.innerText = `${gate.offsetLeft}; ${gate.offsetTop}`;
    setTimeout(moveGates, 20);
}

document.addEventListener('keydown', function (e) {

    if (e.keyCode == 32 && ballTop == 400) {
        ballVelocity = 2;
        attempts++;
        moveBall();
    }

    else if (e.keyCode == 13) {

        if (ballTop == 400) {
            ballVelocity = 4;
            attempts++;
            moveBall();
        }
        else {
            ballVelocity *= 2;
        }
    }

    else if (e.keyCode == 16 && ballTop == 400) {
        ballVelocity = 6;
        attempts++;
        moveBall();
    }

});

let ballTop = 400;
let ballVelocity = 2;

function moveBall(){

    ballTop -= ballVelocity;

    if( ballTop < 0) { // Висота контакту з воротами

        if(gatesLeft < 500 && gatesLeft > 400){
            alert("GOOOL");
            hits++;
        }
        else {
            alert("LOOOSE");
            misses++;
        }

        document.getElementById('stats').innerText =
            "Спроби: " + attempts +
            " | Влучання: " + hits +
            " | Промахи: " + misses;

        ballTop = 400;

        const ball = document.getElementById('ball');
        ball.style['margin-top'] = ballTop + 'px';

    }

    else {

        const ball = document.getElementById('ball');

        if(!ball){
            alert("id='ball' not found");
            return;
        }

        ball.style['margin-top'] = ballTop + 'px';

        setTimeout(moveBall, 20);
    }
}