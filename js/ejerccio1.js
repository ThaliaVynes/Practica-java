let nota1 = Number(prompt('Ingresa la primera nota'))
let nota2 = Number(prompt('Ingresa la segunda nota'))
let nota3 = Number(prompt('Ingresa la tercera nota'))
let nota4 = Number(prompt('Ingresa la cuarta nota'))

let promedio = (nota1 + nota2 + nota3 + nota4) / 4

if (promedio >= 90) {
  alert('Excelente')
} else if (promedio >= 75) {
  alert('Bueno')
} else if (promedio >= 60) {
  alert('Regular')
} else {
  alert('Insuficiente')
}
