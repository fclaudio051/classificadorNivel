let nome = "Marcos";
let XP = 8000;
let mensagem = "O Herói " + nome + " está no nível de " ;

if ( XP <= 1000 && XP >= 0) {
  console.log( mensagem + "Ferro");
} 

else if (XP > 1001 && XP <= 2000 ) {
  console.log( mensagem + "Bronze");
}

else if (XP > 2001 && XP <= 5000) {
  console.log( mensagem + "Prata");
}

else if (XP > 5001 && XP <= 7000) {
  console.log( mensagem + "Ouro");
}

else if (XP > 7001 && XP <= 8000) {
  console.log( mensagem + "Platina");
}

else if (XP > 8001 && XP <= 9000) {
  console.log( mensagem + "Ascendente");
}

else if (XP > 9001 && XP <= 10000) {
  console.log( mensagem + "Imortal");
}

else if (XP > 10001) {
  console.log( mensagem + "Radiante");
}

else {
  console.log ("Valor invalido ou usuário não está cadastrado")
}

