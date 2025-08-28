const contadora = document.querySelector("#contador");
const soma = document.querySelector("#soma");
const subtrai = document.querySelector("#subtrai");

let valor = 0

soma.addEventListener("click",function(){
    valor ++;
    contadora.textContent = valor;
})

subtrai.addEventListener("click",function(){
    if (valor > 0){
          valor --; 
          contadora.textContent = valor;
    }
})
