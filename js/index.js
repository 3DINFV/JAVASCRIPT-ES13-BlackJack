"option strict";

let numCarte = 9;
let txtBanco;
let txtUser;
let vet=new Array(9);   // vettore con i valori delle 9 carte
let nBanco;
let vetTxt;             // vettore delle textbox
let vetCartaGiocata= new Array(9);    // vettore delle carte giocate
let vetP;
let giocoAvviato = false;

window.onload = function (){
    vetP = document.getElementsByClassName("pGioco");
    let btnAvvia = document.createElement("button");
    btnAvvia.setAttribute("id","btnAvvia");
    btnAvvia.setAttribute("onclick","avvia()");
    btnAvvia.innerText = "AVVIA GIOCO";
    vetP[0].append(btnAvvia);
    btnAvvia.classList.add("btn","btn-primary","w-100");
    for(let i=0;i<numCarte;i++){
        let div=document.createElement("div");
        div.classList.add("divNum");
        vetP[1].append(div);
        let txtNum=document.createElement("input");
        txtNum.setAttribute("type","text");
        txtNum.setAttribute("name","txtNum");
        txtNum.setAttribute("readonly",true);
        div.append(txtNum);

        let divCarta = document.createElement("div");
        divCarta.setAttribute("id","carta"+i);
        divCarta.classList.add("carta","divNum");
        vetP[2].append(divCarta);
        divCarta.addEventListener("mouseover",function (){
            visCarta(i);
        });
        divCarta.addEventListener("mouseout",function (){
            nascondiCarta(i);
        });
        divCarta.addEventListener("click",function (){
            visualizza(i);
        });
        vetCartaGiocata[i]=0;
    }
    let btnConfronta = document.createElement("button");
    btnConfronta.setAttribute("id","btnConfronta");
    btnConfronta.setAttribute("onclick","confronta()");
    btnConfronta.setAttribute("disabled","true");
    btnConfronta.innerText="CONFRONTA PUNTEGGIO";
    btnConfronta.classList.add("btn","btn-warning","w-100","mt-4");
    document.getElementsByClassName("container")[0].append(btnConfronta);
}

function avvia(){
    giocoAvviato=true;
    txtUser=document.getElementById("txtUser");
    txtBanco=document.getElementById("txtBanco");
    txtBanco.value="*";
    txtUser.value=0;
    nBanco=Math.floor(Math.random()*6+16);
    vetTxt=document.getElementsByName("txtNum");
    for(let i=0;i<numCarte;i++){
        vet[i]=Math.floor(Math.random()*9+1);
        vetTxt[i].value="*";
        document.getElementById("carta"+i).style.backgroundImage="url(img/retro.jpg)";
    }
    document.getElementById("btnConfronta").disabled = false;
    vetP[3].innerHTML ="";
}

function visCarta(pos){
    if(giocoAvviato)
        document.getElementById("carta"+pos).style.backgroundImage="url(img/q"+vet[pos]+".gif)";
}

function nascondiCarta(pos){
    if(giocoAvviato)
        if(vetCartaGiocata[pos]!=1)
            document.getElementById("carta"+pos).style.backgroundImage="url(img/retro.jpg)";
}

function visualizza(pos){
    vetTxt[pos].value=vet[pos];
    vetCartaGiocata[pos]=1;
    txtUser.value=parseInt(txtUser.value)+vet[pos];
    document.getElementById("carta"+pos).style.backgroundImage = "url(img/q"+vet[pos]+".gif)";
    if(parseInt(txtUser.value)>21){
        vetP[3].innerHTML = "HAI SFORATO!";
        document.getElementById("btnConfronta").disabled = true;
    }
}

function confronta(){
    txtBanco.value=nBanco;
    let nUser = parseInt(txtUser.value);
    document.getElementById("btnConfronta").disabled = true;
    if(nUser>nBanco)
        vetP[3].innerHTML = "HAI VINTO LA PARTITA!";
    else
        vetP[3].innerHTML = "HAI PERSO!!!!";
}