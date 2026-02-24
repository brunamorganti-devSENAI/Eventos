document.getElementById('somaForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio padrão do formulário

    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);

    if (isNaN(num1) || isNaN(num2)) {
        alert('Por favor, insira valores numéricos válidos.');
        return;
    }

    const resultado = num1 + num2;
    alert('O resultado da soma é: ' + resultado);
});
