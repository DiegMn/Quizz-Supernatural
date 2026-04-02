function normalizar(texto){
    return texto
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

let corretas = {
    p1: ["sam e dean winchester", "sam e dean"],
    p2: ["impala"],
    p3: ["castiel"],
    p4: ["crowley"],
    p5: ["verdadeiro"],
    p6: ["fantasma(mulher de branco)", "fantasma (mulher de branco)"],
    p7: ["john winchester", "jhon winchester"],
    p8: ["azazel"],
    p9: ["diario de john winchester"],
    p10: ["kevin"],
    p11: ["bobby", "bobby singer"],
    p12: ["dean"],
    p13: ["pistola"],
    p14: ["lucifer", "lúcifer"],
    p15: ["salvar pessoas, caçar coisas, o negocio da familia"]
};

let pontos = 0;

for(let i=1;i<=15;i++){
    let r = localStorage.getItem("p"+i);
    if(r){
        let ok = corretas["p"+i].some(c => normalizar(c) === normalizar(r));
        if(ok) pontos++;
    }
}


/**
for(let i = 1; i <= 15; i++){
    let respostaUsuario = localStorage.getItem("p" + i);

if(respostaUsuario){
        let respostaNorm = normalizar(respostaUsuario);

        let acertou = corretas["p"+i].some(respostaCorreta =>
            normalizar(respostaCorreta) === respostaNorm
        );

        if(acertou){
            pontos++;
        }
    }
}
*/


/** 
    if(respostaUsuario && respostaUsuario.toLowerCase() === corretas["p"+i].toLowerCase()){
        pontos++;
    }
}
*/

let classificacao = "";
let mensagem = "";

if(pontos <= 3){
    classificacao = "📺 Nem começou a assistir";
    mensagem = "Você ainda está começando sua jornada como caçador !";
}
else if(pontos <= 6){
    classificacao = "🍿 Fã casual";
    mensagem = "Nada mal! Mas ainda pode melhorar.";
}
else if(pontos <= 9){
    classificacao = "👀 Maratonista";
    mensagem = "Você conhece muito bem Supernatural !";
}
else if(pontos <= 12){
    classificacao = "🧠 Fã dedicado";
    mensagem = "Você é um caçador quase perfeito !";
}
else{
    classificacao = "🔥 Caçador experiente ";
    mensagem = "Você é praticamente um irmão Winchester !";
}

let nome = localStorage.getItem("nome");

document.getElementById("nomeUsuario").textContent = nome || "Sem nome";
document.getElementById("pontuacao").textContent =  pontos + "/15";
document.getElementById("classificacao").textContent = classificacao;
document.getElementById("mensagem").textContent = mensagem;

for(let i = 1; i <= 15; i++){
    let respostaUsuario = localStorage.getItem("p" + i);
    let linhaUsuario = document.getElementById("l" + i);

    if(respostaUsuario){
        let respostaNorm = normalizar(respostaUsuario);

        let acertou = corretas["p"+i].some(respostaCorreta =>
            normalizar(respostaCorreta) === respostaNorm
        );

        linhaUsuario.style.color = acertou ? "green" : "red";
    } else {
        linhaUsuario.style.color = "red";
    }
}

/* 
for(let i = 1; i <= 15; i++){
    let respostaUsuario = localStorage.getItem("p" + i);
    let respostaCorreta = corretas["p" + i];

    let linhaUsuario = document.getElementById("l" + i);

    if(respostaUsuario && normalizar(respostaUsuario) === normalizar(respostaCorreta)){
        linhaUsuario.style.color = "green";
    } else {
        linhaUsuario.style.color = "red";
    }
}

*/



    /* 
for(let i = 1; i <= 15; i++){
    let respostaUsuario = localStorage.getItem("p"+i);
    let respostaCorreta = corretas["p"+i];

    let linhaUsuario = document.getElementById("l"+i);

    if(respostaUsuario && respostaUsuario.toLowerCase() === respostaCorreta.toLowerCase()){
        linhaUsuario.style.color = "green";
    } else {
        linhaUsuario.style.color = "red";
    }
}
    */