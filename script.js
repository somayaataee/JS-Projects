///-----1----color flipper App
// let colors =['red','skyblue','yellow','green ','gray'];
// let hexColor =[0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F'];


// function getRandomNumber(length=1){
//     let result=Math.floor(Math.random()*length);
//     return result;
// }

// let colorName = document.querySelector('.colorName');
// function simpleFliipper(){
//     let randomNumber = getRandomNumber(colors.length);
//     document.body.style.backgroundColor =colors[randomNumber];
//     colorName.textContent =colors[randomNumber];
// }

// function hexFlipper(){
//     let hexCode ='#';
//     for(let i=1; i<=6; i++){
//         let randomNumber =getRandomNumber(16);
//         hexCode += hexColor[randomNumber];        
//     }
//     document.body.style.backgroundColor =hexCode;
//     colorName.textContent= hexCode;    
// }

//=============================================================

//------2----------------counter App

let count =0;
let value = document.getElementById('value');

function decrease(){
    // count =count -1;
    count--;
    value.textContent =count;
}
function increase(){
    count++;
    value.textContent=count;

}
function reset(){
    count=0;
    value.textContent=count;
    
}