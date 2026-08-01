/* ===========================
   GALLERY IMAGE VIEWER
=========================== */


document.addEventListener(
"DOMContentLoaded",
()=>{



const images =
document.querySelectorAll(
".gallery-container img"
);





if(images.length === 0)
return;






// Create viewer


const viewer =
document.createElement(
"div"
);


viewer.className =
"image-viewer";



viewer.innerHTML = `

<img id="viewerImage">

<span id="closeViewer">
✕
</span>

`;



document.body.appendChild(
viewer
);






const viewerImage =
document.getElementById(
"viewerImage"
);



const closeViewer =
document.getElementById(
"closeViewer"
);







// Open image


images.forEach(
(image)=>{


    image.addEventListener(
    "click",
    ()=>{


        viewerImage.src =
        image.src;



        viewer.classList.add(
        "show"
        );


    });


});








// Close button


closeViewer.addEventListener(
"click",
()=>{


    viewer.classList.remove(
    "show"
    );


});








// Click outside image


viewer.addEventListener(
"click",
(event)=>{


    if(
        event.target === viewer
    ){


        viewer.classList.remove(
        "show"
        );


    }


});



});