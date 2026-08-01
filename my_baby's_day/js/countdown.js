/* ===========================
   LOVE JOURNEY COUNTDOWN
=========================== */


document.addEventListener(
"DOMContentLoaded",
()=>{


// CHANGE THIS DATE
// Example:
// January 15, 2025 at 8:00 PM


const startDate =
new Date("2025-12-20T05:38:00");





const days =
document.getElementById(
"days"
);


const hours =
document.getElementById(
"hours"
);


const minutes =
document.getElementById(
"minutes"
);


const seconds =
document.getElementById(
"seconds"
);





if(
!days ||
!hours ||
!minutes ||
!seconds
)
return;







function updateTimer(){



    const now =
    new Date();



    const difference =
    now - startDate;





    if(difference < 0)
    return;





    const totalSeconds =
    Math.floor(
        difference / 1000
    );




    const d =
    Math.floor(
        totalSeconds /
        (60*60*24)
    );




    const h =
    Math.floor(
        (
        totalSeconds %
        (60*60*24)
        )
        /
        (60*60)
    );





    const m =
    Math.floor(
        (
        totalSeconds %
        (60*60)
        )
        /
        60
    );





    const s =
    Math.floor(
        totalSeconds %
        60
    );







    days.innerHTML =
    d;



    hours.innerHTML =
    h;



    minutes.innerHTML =
    m;



    seconds.innerHTML =
    s;



}






updateTimer();



setInterval(
updateTimer,
1000
);



});