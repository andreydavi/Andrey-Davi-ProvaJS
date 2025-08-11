let n1 = Math.ceil(Math.random()*100);
let n2 = Math.ceil(Math.random()*100);
let n3 = Math.ceil(Math.random()*100);


if(((n1 <= n2) && (n1 <= n3)) && (n2 <= n3)){
    console.log(n1, n2, n3);
} else if(((n2 <= n1) && (n2 <= n3)) && (n3 <= n1)){
    console.log(n2, n3, n1);
} if(((n3 <= n1) && (n3 <= n2)) && (n2 <= n1)){
    console.log(n1, n2, n3);
}



// if(numero1 < numero2 < numero3){
//     console.log(numero1, numero2, numero3);
// } else if (numero1 < numero3 < numero2){
//     console.log(numero1, numero3, numero2);
// } else if (numero2 < numero1 < numero3 ){
//     console.log(numero2, numero1, numero3);
// } else if (numero2 < numero3 < numero1) {
//     console.log(numero2, numero3, numero1);
// } else if (numero3 < numero2 < numero1){
//     console.log(numero3, numero2, numero1);
// } else if (numero3 < numero1 < numero2) {
//     console.log(numero3, numero1, numero2);
// } else if (numero1 = numero2 < numero3) {
//     console.log(numero1, numero2, numero3);
// } else if (numero1 = numero3 < numero2){
//     console.log(numero1, numero3, numero2);
// } else if (numero2 = numero3 < numero1){
//     console.log(numero2, numero3, numero1);

// // Maior  
// } else if (numero2 = numero3 > numero1){
//     console.log(numero1, numero3, numero2);
// } else if (numero1 = numero3 > numero2){
//     console.log(numero1, numero3, numero2);
// } else if (numero2 = numero1 > numero1){
//     console.log(numero3, numero2, numero1);
// }


