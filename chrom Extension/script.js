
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
tabBtn.addEventListener('click',function(){
    chrome.tabs.query(
  { active: true, currentWindow: true },
  (tabs) => {
    const currentTab = tabs[0];
    list.push(currentTab.url);
    localStorage.setItem("myList",JSON.stringify(list));
    renderList();
  }
);
})

function renderList(){
    let listItem ='';
    for(let i =0 ;i < list.length ; i++){
        listItem +=`
        <li>
            <span class="deleteItem" ondblClick="deleteItem(${i})">X</span>
            <a target = '_blank' href='${list[i]}'>${list[i]}</a>
        </li>
        `
    }
    listEl.innerHTML =listItem;
}

function deleteItem(index){
    list.splice(index,1);
    localStorage.setItem("myList",JSON.stringify(list));
    renderList();
}
