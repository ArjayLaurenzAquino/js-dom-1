function buttonLamp() {
    let element = document.getElementById("lampBottone")
    let imageElement = document.getElementById("lampadina")
    if (element.innerHTML == "Accendi") {
        element.innerHTML = "Spegni"
        imageElement.src = "./img/yellow_lamp.png"
        imageElement.alt = "Lampadina Accesa"
        console.log("Spegni")
    } else if (element.innerHTML == "Spegni") {
        element.innerHTML = "Accendi"
        imageElement.src = "./img/white_lamp.png"
        imageElement.alt = "Lampadina Spenta"
        console.log("Accendi")
    }
}

document.getElementById("lampBottone").addEventListener("click", buttonLamp)