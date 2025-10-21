// function watch(params) {

//     console.log('salom');

// setTimeout(function(){

//     watch()

// },2000  );

// }

// watch()

// let watch = () => {
//     console.log('salom');

// }

// watch()

let s = document.querySelector(".s");
let m = document.querySelector(".m");
let h = document.querySelector(".h");
let hours = document.querySelector(".hours");
let minutes = document.querySelector(".minutes");

function watch() {
    let date = new Date();
    let hour = date.getHours();
    let minute = date.getMinutes();
    let second = date.getSeconds();

    s.style.transform = `rotate(${second * 6}deg)`;
    m.style.transform = `rotate(${minute * 6}deg)`;
    h.style.transform = `rotate(${hour * 30}deg)`;

    setTimeout(function () {
        watch();
    }, 1000);

    hours.innerText = hour < 10 ? `0` + hour : hour;
    minutes.innerText = minute < 10 ? `0` + minute : minute;
}

watch();

let tabsItem = document.querySelectorAll(".tabsItem");
let tabsContentItem = document.querySelectorAll(".tabsContentItem");

for (let i = 0; i < tabsItem.length; i++) {
    tabsItem[i].addEventListener("click", () => {
        for (let k = 0; k < tabsItem.length; k++) {
            tabsItem[k].classList.remove("active");
            tabsContentItem[k].classList.remove("active");
        }

        tabsItem[i].classList.add("active");
        tabsContentItem[i].classList.add("active");
    });
}

let lampa = document.querySelector(".tabsLink__span");
let btn = document.querySelector(".stopwatch__btn");

let stopwatchSeconds = document.querySelector(".stopwatch__seconds");
let stopwatchMinutes = document.querySelector(".stopwatch__minutes");
let stopwatchHours = document.querySelector(".stopwatch__hours");

btn.addEventListener("click", () => {
    if (btn.innerHTML == "START") {
        btn.innerHTML = "STOP";
        lampa.classList.add("active");
        sec();
    } else if (btn.innerHTML == "STOP") {
        btn.innerHTML = "CLEAR";
        lampa.classList.remove("active");
        lampa.classList.add("active_clear");
        clearInterval(foo);
    } else {
        btn.innerHTML = "START";
        lampa.classList.remove("active_clear");
        stopwatchSeconds.innerHTML = 0;
        stopwatchMinutes.innerHTML = 0;
        stopwatchHours.innerHTML = 0;
    }
});

let foo;

function sec() {
    stopwatchSeconds.innerHTML++;

    if (stopwatchSeconds.innerHTML > 59) {
        stopwatchMinutes.innerHTML++;
        stopwatchSeconds.innerHTML = 0;
    } else if (stopwatchMinutes.innerHTML > 59) {
        stopwatchHours.innerHTML++;
        stopwatchMinutes.innerHTML = 0;
    } else if (stopwatchHours.innerHTML > 23) {
        stopwatchHours.innerHTML = 0;
    }

    foo = setTimeout(() => {
        sec();
    }, 1000);
}
