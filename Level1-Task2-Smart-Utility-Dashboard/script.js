// Greeting Based on Time

function updateGreeting() {

    let greeting = document.getElementById("greeting");

    let hour = new Date().getHours();

    if(hour < 12){

        greeting.innerHTML = "🌞 Good Morning!";

    }

    else if(hour < 17){

        greeting.innerHTML = "☀️ Good Afternoon!";

    }

    else{

        greeting.innerHTML = "🌙 Good Evening!";

    }

}

updateGreeting();



// Live Clock

function updateClock(){

    let clock = document.getElementById("clock");

    let now = new Date();

    clock.innerHTML = "Current Time: " + now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();



// Color Changer

const colors = [

"#e74c3c",

"#3498db",

"#27ae60",

"#9b59b6",

"#f39c12",

"#16a085",

"#2c3e50"

];

let colorIndex = 0;

document.getElementById("colorBtn").addEventListener("click",function(){

    colorIndex++;

    if(colorIndex>=colors.length){

        colorIndex=0;

    }

    this.style.transition="0.4s";

    this.style.backgroundColor=colors[colorIndex];

    });



// Calculator

document.getElementById("addBtn").addEventListener("click",function(){

    let num1=document.getElementById("num1").value;

    let num2=document.getElementById("num2").value;

    if(num1==="" || num2===""){

        document.getElementById("result").style.color="red";

        document.getElementById("result").innerHTML="⚠ Please enter both numbers.";

        return;

    }

    let answer=parseFloat(num1)+parseFloat(num2);

    document.getElementById("result").style.color="green";

    document.getElementById("result").innerHTML="Answer : "+answer;

});



// Reset

document.getElementById("resetBtn").addEventListener("click",function(){

    document.getElementById("num1").value="";

    document.getElementById("num2").value="";

    document.getElementById("result").innerHTML="";

});



// Press Enter to Calculate

document.getElementById("num2").addEventListener("keypress",function(event){

    if(event.key==="Enter"){

        document.getElementById("addBtn").click();

    }

});