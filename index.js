const insEl = document.getElementById("ins-el")
const btnEl = document.getElementById("btn-el")
const lung = 3.281
const liquido = 0.264
const peso = 2.204

btnEl.addEventListener("click", function(){
    const metersEl = document.getElementById("meters-el")
    const litersEl = document.getElementById("liters-el")
    const kilosEl = document.getElementById("kilos-el")
    metersEl.innerHTML = `<li>${insEl.value} meters = ${(insEl.value*lung).toFixed(2)} feet | ${insEl.value} feet = ${(insEl.value/lung).toFixed(2)} meters</li>`
    litersEl.innerHTML = `<li>${insEl.value} liters = ${(insEl.value*liquido).toFixed(2)} gallons | ${insEl.value} gallons = ${(insEl.value/liquido).toFixed(2)} liters</li>`
    kilosEl.innerHTML = `<li>${insEl.value} kilos = ${(insEl.value*peso).toFixed(2)} pund | ${insEl.value} pound = ${(insEl.value/peso).toFixed(2)} kilos</li>`
})