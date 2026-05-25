let input=document.getElementById("input")
let input2=document.getElementById("input2")
let boton1=document.getElementById("boton1")
let boton2=document.getElementById("boton2")
let boton3=document.getElementById("boton3")
let boton4=document.getElementById("boton4")
let r=document.getElementById("resultado")
let no1
let no2
let R

boton1.addEventListener("click", ay)
boton2.addEventListener("click", ey)
boton3.addEventListener("click", oy)
boton4.addEventListener("click", uy)

function ay(){

    no1=Number(input.value)
no2=Number(input2.value)
R=no1+no2
r.textContent= R
}

function ey(){

    no1=Number(input.value)
no2=Number(input2.value)
R=no1-no2
r.textContent= R
}

function oy(){

    no1=Number(input.value)
no2=Number(input2.value)
R=no1*no2
r.textContent= R
}

function uy(){

    no1=Number(input.value)
no2=Number(input2.value)
R=no1/no2
r.textContent= R
}
