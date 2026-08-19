// onclick event way-2 ------------>>
function makeSteelBlue() {
    document.body.style.backgroundColor = 'steelBlue';
}
// we will use way-2 most of the time.


// onclick event way-3.1 (different way)----------->>
const GrayButton = document.getElementById('gray-color');
GrayButton.onclick = Gray;

function Gray() {
    document.body.style.backgroundColor = 'Gray';
}



// onclick event way-3.2 (different way)----------->>
const VioletButton = document.getElementById('Violet-color');
VioletButton.onclick = function Violet() {
    document.body.style.backgroundColor = 'Violet';
}



// way-4.1 addEventListener() [function call] ------------->>
const pinkButton = document.getElementById('pink-color');
pinkButton.addEventListener('click', pink);
// pinkButton.addEventListener('whichEvent', whatWillHappen);

function pink() {
    document.body.style.backgroundColor = 'pink';
}



// way-4.2 addEventListener() [direct function] ------------->>
const mediumSeaGreenButton = document.getElementById('mediumSeaGreen-color');
mediumSeaGreenButton.addEventListener('click', function mediumSeaGreen() {
    document.body.style.backgroundColor = 'MediumSeaGreen';  
})



// way-4.3 addEventListener() [directly] Final------------->>
document.getElementById('dodgerBlue-color').addEventListener('click', function() {
    document.body.style.backgroundColor = 'DodgerBlue';
})
/**
 * we will use it most of the time.
 * It's just a simplified version of 4.2
*/


