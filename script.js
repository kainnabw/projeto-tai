
const introText = "Toda história tem um começo... a nossa começou com uma simples mensagem.";
let index = 0;

function typeIntro() {
  if (index < introText.length) {
    document.getElementById("typing-text").innerHTML += introText.charAt(index);
    index++;
    setTimeout(typeIntro, 80);
  }
}
window.onload = typeIntro;
