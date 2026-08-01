/* ===========================
   MAIN SCRIPT
=========================== */


document.addEventListener(
"DOMContentLoaded",
()=>{



/* ===========================
   OPEN LETTER BUTTON
=========================== */


const openLetter =
document.getElementById("openLetter");



if(openLetter){


    openLetter.addEventListener(
    "click",
    ()=>{


        document
        .querySelector(".message")
        .scrollIntoView({

            behavior:"smooth"

        });



        createHearts();


    });


}








/* ===========================
   SURPRISE POPUP
=========================== */


const surpriseBtn =
document.getElementById("surpriseBtn");


const popup =
document.getElementById("lovePopup");


const closePopup =
document.getElementById("closePopup");





if(surpriseBtn){


    surpriseBtn.addEventListener(
    "click",
    ()=>{


        popup.classList.add(
        "active"
        );


        createHearts();



    });


}






if(closePopup){


    closePopup.addEventListener(
    "click",
    ()=>{


        popup.classList.remove(
        "active"
        );


    });


}







/* ===========================
   CLICK OUTSIDE POPUP
=========================== */


window.addEventListener(
"click",
(event)=>{


    if(event.target === popup){


        popup.classList.remove(
        "active"
        );


    }


});







/* ===========================
   SCROLL REVEAL
=========================== */


const revealElements =
document.querySelectorAll(
".reveal"
);



function revealOnScroll(){


    revealElements.forEach(
    (element)=>{


        const position =
        element.getBoundingClientRect()
        .top;



        const screenHeight =
        window.innerHeight;



        if(
            position <
            screenHeight - 120
        ){


            element.classList.add(
            "show"
            );


        }



    });



}



window.addEventListener(
"scroll",
revealOnScroll
);



revealOnScroll();



});








/* ===========================
   FLOATING HEART CREATOR
=========================== */


function createHearts(){



    for(
        let i=0;
        i<15;
        i++
    ){



        let heart =
        document.createElement(
        "div"
        );



        heart.className =
        "heart";



        heart.innerHTML =
        "❤️";



        heart.style.left =
        Math.random()*100+"%";



        heart.style.animationDuration =
        (3+
        Math.random()*4)
        +"s";



        document.body.appendChild(
        heart
        );




        setTimeout(
        ()=>{


            heart.remove();


        },
        7000
        );



    }


}
