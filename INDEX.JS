var randomNumbers1=Math.random();
randomNumbers1=((randomNumbers1)*6)+1;
randomNumbers1=Math.floor(randomNumbers1);
console.log(randomNumbers1);
if (randomNumbers1===1){
    document.querySelector("img").setAttribute("src","./images/dice1.png");
}
else if(randomNumbers1===2){
    document.querySelector("img").setAttribute("src","./images/dice2.png");
}
else if(randomNumbers1===3){
    document.querySelector("img").setAttribute("src","./images/dice3.png");
}
else if(randomNumbers1===4){
    document.querySelector("img").setAttribute("src","./images/dice4.png");
}
else if(randomNumbers1===5){
    document.querySelector("img").setAttribute("src","./images/dice5.png");
}
else{document.querySelector("img").setAttribute("src","./images/dice6.png");}
var randomNumbers2=Math.random();
randomNumbers2=((randomNumbers2)*6)+1;
randomNumbers2=Math.floor(randomNumbers2);
console.log(randomNumbers2);
if (randomNumbers2===1){
    document.querySelector("img.img2").setAttribute("src","./images/dice1.png");
}
else if(randomNumbers2===2){
    document.querySelector("img.img2").setAttribute("src","./images/dice2.png");
}
else if(randomNumbers2===3){
    document.querySelector("img.img2").setAttribute("src","./images/dice3.png");
}
else if(randomNumbers2===4){
    document.querySelector("img.img2").setAttribute("src","./images/dice4.png");
}
else if(randomNumbers2===5){
    document.querySelector("img.img2").setAttribute("src","./images/dice5.png");
}
else{document.querySelector("img.img2").setAttribute("src","./images/dice6.png");}

if (randomNumbers1>randomNumbers2) {
    document.querySelector("h1").innerHTML="Player1 Wins";
    
}
else if(randomNumbers1<randomNumbers2){
    document.querySelector("h1").innerHTML="Player2 wins";
}
else{document.querySelector("h1").innerHTML="Draw";}