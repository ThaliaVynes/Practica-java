let edad = Number(prompt('Ingresa tu edad'))
let estudiante = prompt('¿Eres estudiante? (sí o no)').toLowerCase()
let distancia = Number(prompt('Ingresa la distancia en km'))

let precioBase = distancia * 2
let total = precioBase

if (edad < 18) {
  total = precioBase * 0.5
} else if (edad > 60) {
  total = precioBase * 0.4
} else if (estudiante === 'sí') {
  total = precioBase * 0.75
}

if (distancia > 30) {
  total *= 1.1
}

alert(`Costo final: S/ ${total.toFixed(2)}`)
