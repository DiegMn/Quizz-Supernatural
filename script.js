document.getElementById("form").addEventListener("submit", function(e){
e.preventDefault();

    let nome = document.getElementById("nome").value

    if(!nome.trim()){
    alert("Digite seu nome!");
    return;
    }

    function getRadio(name){
    return document.querySelector(`input[name="${name}"]:checked`)?.value || "";
    }

    localStorage.setItem("nome",nome)

    localStorage.setItem("p1", document.getElementById("p1").value);
    localStorage.setItem("p2", getRadio("p2"));
    localStorage.setItem("p3", document.getElementById("p3").value);
    localStorage.setItem("p4", getRadio("p4"));
    localStorage.setItem("p5", getRadio("p5"));
    localStorage.setItem("p6", getRadio("p6"));
    localStorage.setItem("p7", document.getElementById("p7").value);
    localStorage.setItem("p8", getRadio("p8"));
    localStorage.setItem("p9", getRadio("p9"));
    localStorage.setItem("p10", getRadio("p10"));
    localStorage.setItem("p11", document.getElementById("p11").value);
    localStorage.setItem("p12", getRadio("p12"));
    localStorage.setItem("p13", getRadio("p13"));
    localStorage.setItem("p14", document.getElementById("p14").value);
    localStorage.setItem("p15", getRadio("p15"));


window.location.href="respostas.html"
/* 
    let pergunta1 = document.getElementById("p1").value;
    let pergunta2 = document.querySelector('input[name="p2"]:checked')?.value || "Não respondeu";
    let pergunta3 = document.getElementById("p3").value;
    let pergunta4 = document.querySelector('input[name="p4"]:checked')?.value || "Não respondeu";
    let pergunta5 = document.querySelector('input[name="p5"]:checked')?.value || "Não respondeu";
    let pergunta6 = document.querySelector('input[name="p6"]:checked')?.value || "Não respondeu";
    let pergunta7 = document.getElementById("p7").value;
    let pergunta8 = document.querySelector('input[name="p8"]:checked')?.value || "Não respondeu";
    let pergunta9 = document.querySelector('input[name="p9"]:checked')?.value || "Não respondeu";
    let pergunta10 = document.querySelector('input[name="p10"]:checked')?.value || "Não respondeu";
    let pergunta11 = document.getElementById("p11").value;
    let pergunta12 = document.querySelector('input[name="p12"]:checked')?.value || "Não respondeu";
    let pergunta13 = document.querySelector('input[name="p13"]:checked')?.value || "Não respondeu";
    let pergunta14 = document.getElementById("p14").value;
    let pergunta15 = document.querySelector('input[name="p15"]:checked')?.value || "Não respondeu";


    localStorage.setItem("p1",pergunta1)
    localStorage.setItem("p2",pergunta2)
    localStorage.setItem("p3",pergunta3)
    localStorage.setItem("p4",pergunta4)
    localStorage.setItem("p5",pergunta5)
    localStorage.setItem("p6",pergunta6)
    localStorage.setItem("p7",pergunta7)
    localStorage.setItem("p8",pergunta8)
    localStorage.setItem("p9",pergunta9)
    localStorage.setItem("p10",pergunta10)
    localStorage.setItem("p11",pergunta11)
    localStorage.setItem("p12",pergunta12)
    localStorage.setItem("p13",pergunta13)
    localStorage.setItem("p14",pergunta14)
    localStorage.setItem("p15",pergunta15)
*/



});