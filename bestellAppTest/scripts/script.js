
const speisenRef = document.getElementById('menu');
const warenkorbRef = document.getElementById('warenkorb');
const warenkorbContainerRef = document.getElementById('warenkorbContainer');
//Reference for the header of the warenkorb
const warenKorbHeaderRef = document.getElementById('warenKorbHeader');

//Elementreference on the dialog itself
const dialogRef = document.getElementById('dialog');

//Elementreference on the button to open the dialog
const buttonRef = document.getElementById('dialogButton');

//elementreference on the button container
const buttonContainerRef = document.getElementById('buttonContainer');

//Elementreference on the first Button for the menue of pizzas
const firstBtnRef = document.getElementById('firstBtn');
//Elementreference on the burger menu
const burgerMenuRef = document.getElementById('burgerMenu');

//Elementreference on the menu dialog buttonContainer in responsive view
const menuDialogRef = document.getElementById('menuDialog');

const renderMenuRef = document.getElementById('renderMenuDialog');
const amountRef = document.getElementById('amount');

function pushWarenkorb(event, index, i) {
  event.preventDefault();
  const item = menu[index][i];
  const itemId = item.name.replace(/\s+/g, '');
  const amountInput = document.getElementById(`${itemId}Amount-${i}`);
  const amount = parseInt(amountInput.value) || 0;
  if (amount < 0) {
    alert("Zahl zu klein");
    return;
  }
  else if(amount == 0){
    return;
  }
  const existingItem = basket.find(wkItem => wkItem.name === item.name);
  if (existingItem) {
    existingItem.anzahl += amount;
  } else {
    basket.push({ ...item, anzahl: amount });
  }
  saveToLocalStorage();
  renderWarenkorb("warenkorb", "dialog");
}

const myArray = Object.entries(menu);

function deleteFromWarenkorb(i) {
  basket.splice(i, 1); // Entfernt das Element an der Position i
  saveToLocalStorage();
  renderWarenkorb('warenkorb','dialog');
}

let isMobileView = false;

// Globale Stop-Funktion
function stopClick(event) {
  event.stopPropagation();
}
// Resize-Logik
function checkWindowSize() {
  const currentIsMobile = window.innerWidth < 1100;
  // If the window width is smaller then 1100px, responsive view is activated, else it will turn back to regular view.
  if (currentIsMobile !== isMobileView) {
    isMobileView = currentIsMobile;
    if (isMobileView) {
      responsiveView();
    } else {
        regularScreen();
    }
  }
}
function responsiveView(){
  //Activate responsive view
  warenkorbContainerRef.classList.add('responsiveBasket');
  warenkorbContainerRef.classList.add('displayNone');
  warenkorbRef.classList.add('displayNone');
  buttonContainerRef.classList.add('displayNone');
  renderMenuRef.classList.remove('displayNone');
  warenKorbHeaderRef.classList.remove('displayNone');
}
function regularScreen(){
   // Desktopansicht aktivieren
        warenkorbContainerRef.classList.remove('responsiveBasket');
        warenkorbContainerRef.classList.remove('displayNone');
        warenkorbRef.classList.remove('displayNone');
        buttonContainerRef.classList.remove('displayNone');
        renderMenuRef.classList.add('displayNone');
        warenKorbHeaderRef.classList.add('displayNone');
        closeDialog()
}
// Initial ausführen & bei Resize beobachten
window.addEventListener('load', checkWindowSize, getFromLocalStorage());
window.addEventListener('resize', checkWindowSize);


function increaseAmount(index) {
  basket[index].anzahl++;
  saveToLocalStorage();
  renderWarenkorb("warenkorb", "dialog");
}

function decreaseAmount(index) {
  if (basket[index].anzahl > 1) {
    basket[index].anzahl--;
  } else {
    deleteFromWarenkorb(index);
    return;
  }
  saveToLocalStorage();
  renderWarenkorb("warenkorb", "dialog");
}
  

function openDialog(event){
  const chartButtonRef = document.getElementById('oneButton');
  dialogRef.showModal();
  dialogRef.classList.add('dialog');
  dialogRef.classList.remove('displayNone')
  chartButtonRef.classList.remove('displayNone');
}
function openMenuDialog(){
  menuDialogRef.showModal();
  menuDialogRef.innerHTML  = buttonContainerRef.innerHTML;
  menuDialogRef.innerHTML += `<button onclick="closeMenuDialog()" class="menuBtn">X</button>`;
  menuDialogRef.classList.add('menuDialog');
}
function closeMenuDialog(){
  menuDialogRef.close();
}

function closeDialog(){
  dialogRef.close();
  dialogRef.classList.add('displayNone');
}


function openMenu(){
 openMenuDialog();
}

function saveToLocalStorage(){
  localStorage.setItem('warenkorb', JSON.stringify(basket))
}

function getFromLocalStorage(){
  storedBasket = localStorage.getItem(('warenkorb'));
  storedBasket = JSON.parse(storedBasket) || [];
  storedBasket.forEach((item, i) => {
  basket.push((storedBasket[i])) // []);
  });
  renderWarenkorb("warenkorb", "dialog");
}

function finishOrder(){
  let emptyBasket = [];
  basket = emptyBasket;
  localStorage.clear();
  renderWarenkorb('dialog', 'warenkorb');
  dialogRef.innerHTML= `<button onclick="closeDialog()" class=cartBtn>Warenkorb schließen</button><p>Testbestellung wurde getätigt!</p>`;
  warenkorbRef.innerHTML += "Testbestellung wurde getätigt!";
}

