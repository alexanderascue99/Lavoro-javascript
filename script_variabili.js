let disponibilitadiFrutta = "50%"
let quantitaFrutta = "15,000"

function avvisoDisponibilita() {
    alert("Disponibilita di Frutta solo in Italia" + disponibilitadiFrutta);
}

document.getElementById("frutta-disponibile").onclick = avvisoDisponibilita;



function avvisoQuantita() {
    alert("La quantità totale è:" + quantitaFrutta);
}

document.getElementById("frutta-quantita").onclick = avvisoQuantita


let FruttaperOrdinare = ["Mela", "Pere", "kiwi","Pesca","Uva", "Fichi"];

let Frutta = FruttaperOrdinare [0];
console.log(Frutta); 

Frutta = FruttaperOrdinare [1];
console.log(Frutta);

Frutta = FruttaperOrdinare [2];
console.log(Frutta);

Frutta = FruttaperOrdinare [3];
console.log(Frutta);

Frutta = FruttaperOrdinare [4];
console.log(Frutta);

Frutta = FruttaperOrdinare [5];
console.log(Frutta);

for (let i = 0 ; i < FruttaperOrdinare.length; i++) {
    console.log(FruttaperOrdinare[i]);
}

function FruttadellaLista() {
    let Fruttalista44 = document.getElementById("input-text").value;

    if(FruttaperOrdinare.includes(Fruttalista44)) {
        alert(Fruttalista44 + "Frutta Ordinata"); 
    } else { alert(Fruttalista44 + "Frutta fuori del nostro catalogo")}
}

function AggiungereFruta () {
    let input = document.getElementById("input-text");
    let nuovaFrutta = input.value;
    
    if(nuovaFrutta !=="") {
        FruttaperOrdinare.push(nuovaFrutta);
        console.log("lista aggiornata:" , FruttaperOrdinare);
        input.value = "" ;
        mostralistaHtml();
    }
}

function RimuovereFrutta () {
    FruttaperOrdinare.pop();
    mostralistaHtml()
    console.log("Ordine Rimosso:", FruttaperOrdinare);
}

document.getElementById("button-Frutta").onclick = AggiungereFruta;
document.getElementById("button-Rimuovi").onclick = RimuovereFrutta;

function mostralistaHtml () {
    let listaHTML = document.getElementById("lista-visibile");
    listaHTML.innerHTML = "";
    
    for(let i= 0; i < FruttaperOrdinare.length; i++) {
        let elemento = document.createElement ("li");
        elemento.textContent = FruttaperOrdinare[i];
        listaHTML.appendChild(elemento);
    }
}

mostralistaHtml();