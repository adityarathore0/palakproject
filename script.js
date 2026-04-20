
let text = "Test your knowledge in Physics, Chemistry, Biology & Maths 🚀";
let i = 0;

function type() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text[i];
        i++;

        setTimeout(type, 40);   
    }
}


type();


let btn = document.getElementById("startBtn");
let sound = document.getElementById("clickSound");

btn.onclick = function () {

    sound.play();                

    btn.innerText = "Loading..."; 
    btn.style.transform = "scale(0.9)"; 

    document.body.style.opacity = "0";  

    setTimeout(function () {
        window.location.href = "subjects.html";
    }, 1000);

};