/* ===========================
   MUSIC PLAYER
=========================== */


document.addEventListener(
"DOMContentLoaded",
()=>{


const song =
document.getElementById(
"loveSong"
);



const musicButton =
document.getElementById(
"musicButton"
);





if(!song || !musicButton)
return;






let playing = false;







musicButton.addEventListener(
"click",
()=>{



    if(!playing){



        song.play();



        musicButton.innerHTML =
        "Pause Music ⏸️";



        playing = true;



    }

    else {



        song.pause();



        musicButton.innerHTML =
        "Play Music 🎶";



        playing = false;


    }



});







// Reset button when song ends


song.addEventListener(
"ended",
()=>{


    musicButton.innerHTML =
    "Play Music 🎶";


    playing=false;


});



});