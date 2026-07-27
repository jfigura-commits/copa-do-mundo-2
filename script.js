const frases = [

"🏆 Bem-vindo à Copa do Mundo!",

"⚽ O futebol une milhões de pessoas.",

"🇧🇷 Brasil rumo ao Hexa!",

"🔥 Viva a emoção da Copa!",

"🌍 O mundo inteiro torce junto!"

];

function mensagem(){

let numero = Math.floor(Math.random()*frases.length);

document.getElementById("texto").innerHTML = frases[numero];

}