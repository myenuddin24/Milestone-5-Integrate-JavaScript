/*------------------- DOM -------------------- */

// DOM ---> Document Object Model
/**
 * DOM = html + css + javascript
*/ 


// getElementsByTagName() ----------------->>
/**
 * getElementsByTagName() --> eta diye tag name onujai element gulo ke pabo
 * .innerText ---> eta diye oi tag er vitorer text ke pabo.
*/ 

const liCollection = document.getElementsByTagName('li');
// console.log(liCollection);
// html file theke shob 'li' tag ke pawa jabe.

for (const li of liCollection) {
    // console.log(li.innerText);
}
// pawa 'li' gulor upor loop chalano jabe.



// getElementById() -------------------->>
/**
 * getElementById() --> eta diye id onujai element ke pabo.
 * and oi output ke diye onk kicu kora jabe (array like object).
*/

const favourite1stFood = document.getElementById('mango');
// console.log(favourite1stFood);
// html file theke "mango" namer id ke khuje ane.



// getElementsByClassName() ------------------->>
/**
 * getElementsByClassName() --> eta diye class onujai element gulo ke pabo.
*/

const fav2ndFood = document.getElementsByClassName('fruit');
// console.log(fav2ndFood);
// html file theke "fruit" namer class gulo ke khuje ane.



// querySelectorAll() ---------------------->>
/**
 * querySelectorAll() ---> eta diye "class" or "id" onujai element ke pabo
 * but "id"r jonno [#] and "class"r jonno [.] dite hobe (like css).
*/

const fruit = document.querySelectorAll('#favo-fruits');
// console.log(fruit);
// html file theke "favo-fruits" namer 'id' ke pabo

const fruit2 = document.querySelectorAll('#favo-fruits li');
// console.log(fruit2);
// html file theke "favo-fruits" namer 'id'r vitorer 'li' gulo ke pabo

const fruit3 = document.querySelectorAll('.fruit');
// console.log(fruit3);
// html file theke "fruit" namer 'class' gulo ke pabo.



// querySelector() -------------------->>
/**
 * querySelector() ---> eta diye "class" or "id" onujai element ke pabo
 * but "id"r jonno [#] and "class"r jonno [.] dite hobe (like css).
 * eta diye "class" or "id" call korle oitar vitorer only 1st element ke pabo
*/

const fruit4 = document.querySelector('#favo-fruits li');
// console.log(fruit4);
// "favo-fruits" namer 'id'r vitorer 1st 'li' ke pabo.



/**
* getAttribute() --> Dynamic vabe attribute gulor value ke pawa jai.
* setAttribute() --> Dynamic vabe attribute and oi attributer value set kora.
* .innerHTML ----> Dynamic vabe vitorer html gulo ke pawa jai/lekha jai.
* .innerText ---> Dynamic vabe tag er vitorer text gulo ke pawa jai/lekha jai.
*/



// JS diye Style ----------------->>
const favoPlaces = document.getElementById('tourist-spot');
// console.log(favoPlaces);
favoPlaces.style.backgroundColor = 'lightgray';
favoPlaces.style.border = '2px solid steelblue';
favoPlaces.style.borderRadius = '15px';
favoPlaces.style.padding = '20px';
/**
 * evabe chaile JS theke Style o kora jai.
 * variableName.style.styleName = 'styleValue'
*/



// classList ----------------->> (class add or remove kora jai)
const mostFavo = document.getElementById('most-favo');
// console.log(mostFavo);
mostFavo.classList.add('blueviolet');
mostFavo.classList.remove('large-text');

// evabe "classList" diye "class" add and remove kora jai.



/**
 * createElement() ---> new tag/element create kora jai.
 * createTextNode() ---> kono tag er inside text lekha jai.
 * appendChild() ----> kono tag er vitore element/inside text set kore.
 * insertBefore(x, y) ----> tag er vitore 'x' er value add hobe 'y' er age diye.
*/
const newParagraph = document.createElement('p');
const insideText = document.createTextNode('I love Traveling.');
// newParagraph.innerText = 'I love Traveling.' // evabeo inside text set kora jai.
newParagraph.appendChild(insideText);

const element = document.getElementById('tourist-spot');
const spot = document.getElementById('spot-list');
// element.appendChild(newParagraph); // eta normally niche diye add kore.
element.insertBefore(newParagraph, spot); 

                                
//------------------------------->>>
const rr = document.createTextNode(' ami jabo');
const aa = document.getElementById('shu');
aa.appendChild(rr);
// evabe kono tag er inside text add kora jai.


/**
 * .parentNode ----> eta diye kono node er "Parent" node ber kora jai.
 * .childNode ----> eta diye kono node er "child" node ber kora jai.
*/



// innerText -------------------------->>
const newPlace = document.createElement('li');
newPlace.innerText = 'Srimonggol'
const spotList = document.getElementById('spot-list');
spotList.appendChild(newPlace);



// innerHTML -------------------------->>
const newSection = document.createElement('section');
newSection.innerHTML = `
<h3>This section is made by JS innerHTML</h3>
<ol>
<li>list-1</li>
<li>list-2</li>
<li>list-3</li>
</ol>
`
const mainSection = document.getElementById('main-section');
mainSection.appendChild(newSection)


