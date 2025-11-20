const btnEx01 = document.querySelector("#ex01")
const btnEx02 = document.querySelector("#ex02")
const btnEx03 = document.querySelector("#ex03")
const btnEx04 = document.querySelector("#ex04")
const btnEx05 = document.querySelector("#ex05")
const btnEx06 = document.querySelector("#ex06")
const btnEx07 = document.querySelector("#ex07")
const btnEx08 = document.querySelector("#ex08")
const btnEx09 = document.querySelector("#ex09")
const btnEx10 = document.querySelector("#ex10")
const btnEx11 = document.querySelector("#ex11")
const btnEx12 = document.querySelector("#ex12")
const btnEx13 = document.querySelector("#ex13")
const btnEx14 = document.querySelector("#ex14")
const btnEx15 = document.querySelector("#ex15")


function ex01() {
    let contadora = 1

    while (contadora < 11) {
        console.log(contadora)
        contadora++
    }

}
btnEx01.addEventListener('click', ex01)



function ex02() {
    let contadora = 1
    let soma = 0

    while (contadora <= 100) {

        soma += contadora
        contadora++

        console.log("a soma dos números de 1 ao 100 é: " + soma)
    }

}
btnEx02.addEventListener('click', ex02)



function ex03() {

    let numero = 1

    while (numero < 51) {
        if (numero % 2 == 0) {
            console.log("Numeros pares " + numero)
        }
        numero++
    }

}
btnEx03.addEventListener('click', ex03)



function ex04() {

    let contadora = 1
    let soma = 0
    let media = 0

    while (contadora <= 5) {
        const numero = Number(prompt(`Digite o ${contadora}º numero`))
        soma += numero
        contadora++

    }

    media = soma / 5
    alert(media)

}
btnEx04.addEventListener('click', ex04)



function ex05() {

    let numero = parseInt(prompt("Digite um número"))
    let contadora = 1
    let tabuada = 1

    while (contadora <= 10) {
        tabuada = numero * contadora
        contadora++
        console.log(tabuada)
    }

}
btnEx05.addEventListener('click', ex05)



function ex06() {

    let numero = parseInt(prompt("Digite um número inteiro: "))
    let contadora = 1

    while (contadora <= numero) {
        if (numero % contadora == 0) {
            console.log(contadora)
        }
        contadora++
    }

}
btnEx06.addEventListener('click', ex06)



function ex07() {

    let numero = parseInt(prompt("Digite um número"))
    let i = 2
    let primo = true

    if (numero <= 1) {
        primo = false
    }

    while (i < numero && primo) {
        if (numero % i === 0) {
            primo = false
        }
        i++
    }

    if (primo) {
        alert(numero + " é um número primo")
    } else {
        alert(numero + " não é um número primo")
    }

}
btnEx07.addEventListener('click', ex07)



function ex08() {

    let limite = parseInt(prompt("Digite um número inteiro:"));

    let a = 0;
    let b = 1;

    console.log(a); // primeiro número
    while (b <= limite) {
        console.log(b);

        let proximo = a + b;
        a = b;
        b = proximo;
    }

}
btnEx08.addEventListener('click', ex08)



function ex09() {
    let contador = 1;
    let somaIdades = 0;

    while (contador <= 5) {
        let nome = prompt("Digite o nome da pessoa " + contador + ":");
        let idade = parseInt(prompt("Digite a idade de " + nome + ":"));

        somaIdades += idade;
        contador++;
    }

    let media = somaIdades / 5;
    console.log("A média das idades é: " + media);
}
btnEx09.addEventListener('click', ex09)


function ex10() {

    let a = 0;
    let b = 1;
    let contador = 1;

    console.log(a);
    console.log(b);

    while (contador <= 18) {
        let proximo = a + b;
        console.log(proximo);

        a = b;
        b = proximo;

        contador++;
    }


}
btnEx10.addEventListener('click', ex10)


function ex11() {

    let numero = parseInt(prompt("Digite um número inteiro:"));
    let soma = 0;
    let contador = 1;

    while (contador <= numero) {
        if (contador % 2 === 0) {
            soma += contador;
        }
        contador++;
    }

    console.log("A soma dos números pares é: " + soma);


}
btnEx11.addEventListener('click', ex11)


function ex12() {

    let i = 1;

    while (i <= 50) {
        if (i % 2 !== 0) {
            console.log(i);
        }
        i++;
    }


}
btnEx12.addEventListener('click', ex12)



function ex13() {

    let numero = prompt("Digite um número inteiro:");
    let index = 0;

    while (index < numero.length) {
        console.log(numero[index]);
        index++;
    }


}
btnEx13.addEventListener('click', ex13)


function ex14() {

    let n = parseInt(prompt("Digite um número para calcular o fatorial:"));
    let fatorial = 1;
    let contador = n;

    while (contador > 1) {
        fatorial *= contador;
        contador--;
    }

    console.log("O fatorial de " + n + " é: " + fatorial);


}
btnEx14.addEventListener('click', ex14)



function ex15() {
    
    let somaIdades = 0;
    let quantidade = 0;
    
    let nome = prompt("Digite um nome (ou 'fim' para encerrar):");
    
    while (nome.toLowerCase() !== "fim") {
        let idade = parseInt(prompt("Digite a idade de " + nome + ":"));
        
        somaIdades += idade;
        quantidade++;
        
        nome = prompt("Digite outro nome (ou 'fim' para encerrar):");
    }
    
    if (quantidade > 0) {
        let media = somaIdades / quantidade;
        console.log("A média das idades é: " + media);
    } else {
        console.log("Nenhuma idade foi informada.");
    }
    
}
btnEx15.addEventListener('click', ex15)





