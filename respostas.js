


document.getElementById("l1").textContent = localStorage.getItem("p1")
document.getElementById("l2").textContent = localStorage.getItem("p2")
document.getElementById("l3").textContent = localStorage.getItem("p3")
document.getElementById("l4").textContent = localStorage.getItem("p4")
document.getElementById("l5").textContent = localStorage.getItem("p5")
document.getElementById("l6").textContent = localStorage.getItem("p6")
document.getElementById("l7").textContent = localStorage.getItem("p7")
document.getElementById("l8").textContent = localStorage.getItem("p8")
document.getElementById("l9").textContent = localStorage.getItem("p9")
document.getElementById("l10").textContent = localStorage.getItem("p10")
document.getElementById("l11").textContent = localStorage.getItem("p11")
document.getElementById("l12").textContent = localStorage.getItem("p12")
document.getElementById("l13").textContent = localStorage.getItem("p13")
document.getElementById("l14").textContent = localStorage.getItem("p14")
document.getElementById("l15").textContent = localStorage.getItem("p15")

for(let i = 1; i <= 15; i++){
    document.getElementById("l" + i).textContent = localStorage.getItem("p" + i) || "Não respondeu";
}