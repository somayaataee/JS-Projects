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
// let count =0;
// let value = document.getElementById('value');

// function decrease(){
//     // count =count -1;
//     count--;
//     setColor();
// }
// function increase(){
//     count++;
//     setColor();
// }
// function reset(){
//     count=0;
//     setColor();
// }

// function setColor(){
// if(count > 0){
//     value.style.color = 'green';
// }else if(count < 0){
//     value.style.color = 'red';
// }else{
//     value.style.color ='gray';
// }
//     value.textContent=count;
// }

//=============================================================

//------3----------------review App

// const reviews =[
//     {id:1,name:'shrek',gender:1,job:'Boss',img:'./images/Shrek_Dreamworks_Animation_Wiki_Fandom.jpg',text:'you are the best'},
//     {id:2,name:'Snow White',gender:0,job:'Web Developer',img:'./images/Snow_White_Disney_Princess.jpg',text:'you are beuty and nice'},
//     {id:1,name:'Tom',gender:1,job:'Designer',img:'./images/Tom_Cat_Character_Profile_Wikia_Fandom_characterprofile.jpg',text:'you are  verrry noisy'},
// ]

// const img = document.getElementById('person-image');
// const autor= document.getElementById('autor');
// const job = document.getElementById('job');
// const text = document.getElementById('info');
// const prevBtn = document.querySelector('.prev-btn');
// const nextBtn = document.querySelector('.next-btn');


// let currenItem = Math.floor(Math.random()*reviews.length);

// function showItem(index){
//     let item =reviews[index];
//     img.src = item.img;
//     autor.textContent =item.name;
//     job.textContent =item.job;
//     text.textContent=item.text;
// }


// nextBtn.addEventListener('click',function(){
// currenItem ++;

// if(currenItem >= reviews.length){
//     currenItem =0;
// }
//     showItem(currenItem);
// });

// prevBtn.addEventListener('click',function(){
//     currenItem --;
//     if(currenItem < 0){
//         currenItem =reviews.length -1 ;
//     }
//     showItem(currenItem);
// })

// --4============= Chrom Extension ===========================
const inputEl = document.getElementById('input-el');
const saveBtn =document.getElementById('save-btn');
const tabBtn = document.getElementById('tab-btn');
const deleteBtn = document.getElementById('delete-btn');
const listEl = document.getElementById('list-el');

let list = [];
const localStorageList = JSON.parse(localStorage.getItem('myList'));
if(localStorageList){
    list = localStorageList;
    renderList();
}

deleteBtn.addEventListener('dblclick',function(){
    localStorage.clear();
    list=[];
    renderList();
})
saveBtn.addEventListener('click',function(){
   list.push(inputEl.value);
   localStorage.setItem("myList",JSON.stringify(list));
   renderList();
   inputEl.value ='';
    
});

function renderList(){
    let listItem ='';
    for(let i =0 ;i < list.length ; i++){
        listItem +=`
        <li>
            <a target = '_blank' href='${list[i]}'>${list[i]}</a>
        </li>
        `
    }
    listEl.innerHTML =listItem;
}
