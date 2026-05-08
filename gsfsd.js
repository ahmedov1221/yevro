let inp = document.getElementById("inp")
let sel = document.getElementById("sel")
let btn = document.getElementById("btn")
let text = document.getElementById("text")

btn.onclick = function(){

    let qiymat = Number(inp.value)
    let valyuta = sel.value

    let usd = 12700
    let eur = 13800

    if(valyuta == "usd"){
        text.innerHTML = qiymat * usd + " so'm"
    }

    else if(valyuta == "eur"){
        text.innerHTML = qiymat * eur + " so'm"
    }

    else if(valyuta == "uzs"){
        text.innerHTML = (qiymat / usd).toFixed(2) + " $"
    }

}