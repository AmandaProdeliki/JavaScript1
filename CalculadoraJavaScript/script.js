//variavel dos elementos da calculadora
let visor = document.getElementById("visor");
let historico = document.getElementById("historico");
let botaoLimpar = document.getElementById("limpar");
let botaoIgual = document.getElementById ("igual");
let botaoApagar = document.getElementById ("apagar");
let botaoSinal = document.getElementById ("sinal");

let botoesNumero = document.querySelectorAll(".numero");
let botoesOperador = document.querySelectorAll(".operador");

//variaveis de controle
let primeiroNumero = null;      //numero antes do operador
let operador = null;           // + - * /
let simboloOperador = "";
let novoNumero = true;          //o proximo digito começa um novo numero

//teclado do computador
let teclasNumero = "0123456789.";
let simbolos = {"+": "+", "-": "-", "*":"x", "/": "÷"};


//Função para digitar os numeros
function digitar (valor)
{
    if (valor === "." && !novoNumero && visor.value.includes (".")) {  //& significa o E 
        return;  //ja tem ponto ignora
    }

    if (novoNumero){
        if (valor ===".") {
             visor.value = "0.";   //substitui o que estava no valor
        }
        else {
            visor.value = valor;
        } 
        novoNumero = false;

        } else {
        visor.value +=valor;  //pega o que ja tem, adicionando com o novo
    }
}

//Funçao escolher o tipo da operação
function escolherOperador (op, simbolo)
{
    if (operador!==null && !novoNumero ){
        calcular(true);
    }

    primeiroNumero = Number(visor.value);
    operador = op;
    simboloOperador = simbolo;
    novoNumero = true;

    historico.textContent= primeiroNumero + " " + simboloOperador;
}

// funçao para calcular as operações
function calcular(continuando)
{
    if(operador === null) {
        return;  //nada para calcular
    }

    let segundoNumero = Number(visor.value);
    let resultado;

    switch (operador){

        case "+" :
            resultado = primeiroNumero + segundoNumero; console.log(operador);
            break;
        case "-":
            resultado = primeiroNumero - segundoNumero;
            break;

        case "*":
            resultado = primeiroNumero * segundoNumero;
            break;

        case "/":
            if (segundoNumero === 0) {
                historico.textContent = primeiroNumero + " " + simboloOperador + "0 = ";
                visor.value = "Erro";
                operador = null;
                novoNumero= true;
                return;
            }
            resultado = primeiroNumero / segundoNumero;
            break;
    }

    // conta completa
    if (continuando !== true){
        historico.textContent = primeiroNumero + " " + simboloOperador + " " + segundoNumero + " = ";
    }

    //arredonda
     visor.value = Number (resultado.toFixed(8)); 

     operador = null;
     novoNumero = true;
    }


//função limpar
function limpar()
{
    visor.value ="0";
    historico.textContent = "";
    primeiroNumero = null;
    operador = null;
    simboloOperador = "";
    novoNumero = true;

}

//funçao apagar
function apagar()
{
    if (novoNumero){
        return;
    }
    visor.value = visor.value.slice(0, -1);

    if (visor.value === " "|| visor.value === "-"){
        visor.value = "0";
        novoNumero = true;
    }
}

//funçao sinal
function trocarSinal()
{
    if(visor.value ==="0" || visor.value==="Erro"){
        return;
    }
    if (visor.value.startsWith("-")){
        visor.value = visor.value.slice(1);
    }else{
        visor.value ="-" + visor.value;
    }
    
}


//funçao do teclado do computador
function lerTeclado(evento)
{
    let tecla = evento.key;

    if (teclasNumero.includes(tecla)) {
        digitar(tecla);

    } else if (tecla === ","){
        digitar(".");

    } else if (simbolos[tecla] !== undefined){
        evento.preventDefault();
        escolherOperador(tecla, simbolos[tecla]); 

    } else if (tecla === "Enter" || tecla === "="){
        evento.preventDefault();
        calcular();

    }else if (tecla === "Backspace"){
        apagar();

    } else if (tecla === "Espace"){
        limpar();
    }else if (tecla === "t"){
        trocarSinal();

    } else if (tecla === "c" || tecla === "C") {
        limpar();
    }

}



// Eventos dos botões
for (let botao of botoesNumero) {
    botao.addEventListener('click', function() {
        digitar(botao.value);
    });
}

for (let botao of botoesOperador) {
    botao.addEventListener('click', function(){
        escolherOperador(botao.dataset.op, botao.value);
    });
}

botaoIgual.addEventListener('click', calcular);
botaoLimpar.addEventListener('click', limpar);
botaoApagar.addEventListener('click', apagar);
botaoSinal.addEventListener('click', trocarSinal);

document.addEventListener('keydown', lerTeclado);
    //console.log(evento.key);
