function validarCampos() {
    const numero1 = document.getElementById('numero1');
    const numero2 = document.getElementById('numero2');
    let esValido = true;
    
    numero1.classList.remove('error');
    numero2.classList.remove('error');
    
    if (numero1.value === '' || numero1.value === '0') {
        numero1.classList.add('error');
        esValido = false;
    }
    
    if (numero2.value === '' || numero2.value === '0') {
        numero2.classList.add('error');
        esValido = false;
    }
    
    return esValido;
}

function calcular(operacion) {
    if (!validarCampos()) {
        document.getElementById('resultado').innerHTML = 'Error: Los campos no pueden estar vacíos o ser cero';
        return;
    }
    
    const num1 = parseFloat(document.getElementById('numero1').value);
    const num2 = parseFloat(document.getElementById('numero2').value);
    let resultado;
    
    switch(operacion) {
        case 'suma':
            resultado = num1 + num2;
            break;
        case 'resta':
            resultado = num1 - num2;
            break;
        case 'multiplicacion':
            resultado = num1 * num2;
            break;
        case 'division':
            resultado = num1 / num2;
            break;
    }
    
    document.getElementById('resultado').innerHTML = `Resultado: ${resultado}`;
}

document.getElementById('numero1').addEventListener('input', function() {
    this.classList.remove('error');
});

document.getElementById('numero2').addEventListener('input', function() {
    this.classList.remove('error');
});