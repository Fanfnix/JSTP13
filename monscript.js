/* Toutes les variables */
let li = document.querySelector("#listeCourses li");
let myinput = document.querySelector("#myInput");
let btn = document.querySelector(".btn");
let liste = document.querySelector("ul");

let dateJour = new Date(Date.now());
let dateJourFr = dateJour.toLocaleDateString('fr-FR')

let h2 = document.querySelector("h2");
h2.innerHTML += ` : ${dateJourFr}`;

/* Tous les évènements */
li.addEventListener('click', ()=>{
    li.classList.toggle("itemCheck");
})

btn.addEventListener('click', addProduct);

document.addEventListener('keyup',function(event){
    if (event.key == "Enter") addProduct();
})

/* Les fonctions */
function addProduct() {
    let value = myinput.value;
    if (value != "") if (value.charAt(0) == value.charAt(0).toLowerCase()) value.charAt(0).toUpperCase();
    if (value == "" || liste.innerText.includes(value)) {
        alert("Erreur de saisie")
    } else {
        alert("Produit ajouté");
        let li = document.createElement("li");
        li.textContent = value;
        li.addEventListener('click', ()=>{li.classList.toggle("itemCheck");})
        liste.insertAdjacentElement("beforeend", li);
    }
    myinput.value = "";
}