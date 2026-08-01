/* ===========================
   PEONY PETAL GENERATOR
=========================== */


document.addEventListener(
"DOMContentLoaded",
()=>{


const container =
document.getElementById(
"petals-container"
);



if(!container) return;





function createPetal(){



    const petal =
    document.createElement(
    "div"
    );



    petal.className =
    "petal";





    // Random petal image

    const randomPetal =
    Math.random() > 0.5
    ? "petal 1.webp"
    : "petal2.webp";



    petal.style.backgroundImage =
    `url('img/peonies/${randomPetal}')`;







    // Random position


    petal.style.left =
    Math.random()*100+"vw";







    // Random size


    const size =
    20 +
    Math.random()*35;



    petal.style.width =
    size+"px";



    petal.style.height =
    size+"px";







    // Random speed


    const duration =
    5 +
    Math.random()*8;



    petal.style.animationDuration =
    duration+"s";






    container.appendChild(
    petal
    );






    // Remove after falling


    setTimeout(
    ()=>{


        petal.remove();


    },
    duration*1000
    );



}







/* Create petals continuously */


setInterval(
createPetal,
500
);



});