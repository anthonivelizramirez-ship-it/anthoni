function calcular() {
    let cuenta = parseFloat(document.getElementById("cuenta").value);
    let porcentaje = parseFloat(document.getElementById("porcentaje").value);
    let personas = parseInt(document.getElementById("personas").value);

    // Validación básica
    if (isNaN(cuenta) || cuenta <= 0) {
        alert("Ingresa un monto válido");
        return;
    }

    if (isNaN(personas) || personas <= 0) {
        alert("Número de personas inválido");
        return;
    }

    // Cálculos
    let propina = cuenta * (porcentaje / 100);
    let total = cuenta + propina;
    let porPersona = total / personas;

    // Mostrar resultados
    document.getElementById("propina").textContent = propina.toFixed(2);
    document.getElementById("total").textContent = total.toFixed(2);
    document.getElementById("porPersona").textContent = porPersona.toFixed(2);
}