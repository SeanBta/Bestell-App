//This function renders the Menu itself
function renderMenu(object, index){
  speisenRef.innerHTML = "";  // Leert die Referenz auf 
  buttonContainerRef.innerHTML = "";  // Leere das Button-Container
  renderDishes(object, index);
  renderDishNames();
}
//This Function renders the dishes for each Menu
function renderDishes(object, index){
  object[index].forEach((item, i) => {
    const itemId = item.name.replace(/\s+/g, ''); // Leerzeichen entfernen für gültige ID
    speisenRef.innerHTML += `<div class="dishes">
        ${item.name} <br> ${item.price + "€"}
        <form onsubmit="pushWarenkorb(event, ${index}, ${i})">
          <label>
            Anzahl:
            <input type="number" min="0" id="${itemId}Amount-${i}" value="1" class="input" onclick="event.stopPropagation()">
          </label>
          <button class="btn" type="submit" onclick="pushWarenkorb(event, ${index}, ${i})">+</button>
        </form>
      </div>
    `;
  });
}
function renderDishNames(){
   // Buttons basierend auf den Menüpunkten erstellen
  dishNames.forEach((menuName, menuIndex) => {
    // Erstellt Buttons mit den Menünamen
    buttonContainerRef.innerHTML += `<button class="renderMenu" id="${menuName}" onclick="renderMenu(menu, ${menuIndex}), closeMenuDialog()">${menuName}</button>`;
  });
}


function renderWarenkorb(id1, id2) {
  const target1 = document.getElementById(id1);
  const target2 = document.getElementById(id2);
  const content = [`<h2 style="text-decoration: underline">Warenkorb</h2>`];
  let sum = 0;
  content.push(`<button onclick="closeDialog()" class="cartBtn closeButton" id="oneButton">Warenkorb schließen</button>`);
  renderContent(content);
  checkSum(sum,content);
  const finalHtml = content.join("");

  // Beides aktualisieren
  target1.innerHTML = finalHtml;
  target2.innerHTML = finalHtml;
}
function renderContent(content){
  basket.forEach((item,index) => {
    let itemPrice = item.price.toString();
    itemPrice = itemPrice.replace(".",",");
    content.push(`
      <p>
        ${item.name}<br>
        ${itemPrice} €<br>
        Menge: ${item.anzahl}
        <button onclick="deleteFromWarenkorb(${index})">X</button>
        <button onclick="decreaseAmount(${index})">-</button>
        <button onclick="increaseAmount(${index})">+</button>
      </p>
      <hr>
    `);
  });
}
function checkSum(sum,content){
  basket.forEach((item) => {
    sum += item.price * item.anzahl;
  });
  if(sum <= 0){
  content.push(`<p>Summe: ${sum.toFixed(2)}€ <br>Dein Warenkorb ist leer</p>`)
}
else{
  content.push(`<p>Summe: ${sum.toFixed(2)}€</p>`);
}
if(basket.length != 0){
  content.push(`<button class="orderButton" onclick="finishOrder();">Jetzt kostenpflichtig bestellen!</button>`);
}
}