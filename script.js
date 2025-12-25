const btn = document.getElementById("surpresaBtn");
const overlay = document.querySelector(".overlay");
const conteudo = document.querySelector(".conteudo");
const datas = document.querySelector(".datas");

datas.style.display = "none";

const texto1 = `Eu não cheguei no começo da sua história.
Houve outros nomes antes do meu, outras mãos que tocaram seu rosto quando eu ainda não existia no seu mundo, outros beijos que ensinaram seu corpo a reconhecer
Eu cheguei quando amar já não era brincadeira. Quando o coração sabia o peso de prometer e o custo de ir embora.
Cheguei quando você já entendia que amor não é intensidade sem cuidado, mas escolha diária.
E eu te escolhi. Com tudo o que sou.
Com tudo o que ainda estou aprendendo a ser.
Quando penso em você, não penso em posse. Penso em pertencimento calmo.
Meu corpo reconhece o seu como quem lembra um idioma antigo que nunca precisou
Eu amo até as suas partes cansadas.
As que não brilham. As que não sabem pedir. Amo o que em você é força e o que é fragilidade escondida.
Eu não quero ser a exceção da sua vida.
Quero ser a constância. O amor que fica quando o encanto vira rotina, quando o desejo aprende a respeitar o tempo, quando o mundo pesa e o coração procura abrigo.
Se eu não fui o primeiro amor, que eu seja o amor que ensina a ficar. O último não por falta de opções, mas por plenitude.
Eu não quero te prender. Quero te acolher.
Não quero te convencer. Quero te reconhecer.
Que você me ame não como quem precisa,
mas como quem encontra. Como quem chega cansado e finalmente entende que não precisa mais ir.
Porque meu amor por você não pede começo perfeito. Ele pede continuidade verdadeira. E se for para ficar, que seja inteiro, consciente, e profundo o suficiente para atravessar o tempo sem se perder de si..`;

const texto2 = `Tudo começou com uma simples mensagem, daquelas que a gente envia sem muita pretensão, mas que, sem saber, mudam tudo..A.conversa fluiu, o tempo passou, e o que parecia ser apenas mais um papo qualquer, virou refúgio, conexão, vontade de estar perto mesmo longe. De repente, você já fazia parte dos meus dias, dos meus pensamentos e dos meus planos. E hoje, olhando pra trás, vejo que aquela mensagem foi o início do melhor capítulo da minha vidas o capítulo em que eu te encontrei.
Eu te amo!.`;

btn.onclick = () => {
  overlay.style.display = "none";
  conteudo.classList.remove("oculto");

  escreverTexto(texto1, "texto1", () => {
    escreverTexto(texto2, "texto2", () => {
      datas.style.display = "block";
    });
  });
};

function escreverTexto(texto, id, callback) {
  const el = document.getElementById(id);
  let i = 0;
  el.innerHTML = "";

  const intervalo = setInterval(() => {
    el.innerHTML += texto[i];
    i++;

    if (i >= texto.length) {
      clearInterval(intervalo);
      if (callback) callback();
    }
  }, 30);
}
