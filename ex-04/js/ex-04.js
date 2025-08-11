const sexo = []
const idade = [];
const salario = [];

for(let i = 0; i <= 299; i++) {
    sexo.push(Math.ceil(Math.random()*2));
    idade.push(Math.ceil(Math.random()*90));
    salario.push(Math.ceil(Math.random()*20000));
}

let totalSalario = 0;
salario.forEach(salario => {
    totalSalario += salario;
})
mediaSalario = totalSalario/300;

let homens = 0;
let mulheres = 0;
sexo.forEach(sexo => {
    if(sexo === 2){
        mulheres++;
    } else if (sexo === 1) {
        homens++;
    }
})

let totalIdade = 0;
idade.forEach(idade => {
    totalIdade += idade;
})
mediaIdade = totalIdade/300;

maiorSalario = 0;
menorSalario = 20000;
salario.forEach(salario => {
    if(salario > maiorSalario){
        maiorSalario = salario
    }

    if(salario < menorSalario){
        menorSalario = salario
    }
})

console.log(`A média de salário é ${mediaSalario.toFixed(1)}`);
console.log(`O maior salário é de ${maiorSalario} e o menor é de ${menorSalario}`);
console.log(`A quantidade de mulheres é de ${mulheres}`);
console.log(`A quantidade de homens é de ${homens}`);
console.log(`A média de idade é ${mediaIdade.toFixed(1)}`);
