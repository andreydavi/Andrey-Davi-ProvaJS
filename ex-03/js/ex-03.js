const numeros = [];

for(let i = 0; i <= 199; i++) {
    numeros.push(Math.ceil(Math.random()*1000));
}

console.log(numeros);
let par = 0;
let impar = 0;

numeros.forEach(numero => {
    if(numero % 2 === 0){
        par++;
        
    } else {
        impar++; 
    }
})

let numeros500 = 0;

numeros.forEach(numero => {
    if(numero> 500){
       numeros500++;
}
})

let numerosIntervalo = 0;
numeros.forEach(numero => {
    if((numero >= 300) && (numero <= 700)){
        numerosIntervalo++;
    }
})

console.log(numeros);
console.log(`O total de números ímpares e pares são respectivamente: ${impar, par}`);
console.log(`O total de números maiores que 500 é de: ${numeros500}`);
console.log(`O total de números entre 300 e 700 é de ${numerosIntervalo}`);



