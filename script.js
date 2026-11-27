
function convertir() {
    let temperatura = document.getElementById("centigrados").value;

    if (temperatura === "") {
        alert("Ingrese una temperatura");
        return;
    }

    let celsius = Number(temperatura);
    let fahrenheit = (celsius * 9 / 5) + 32;
    let estado;

    if (celsius <= 0) {
        estado = "<section class = \"resultados\"><p style='color: pink ;'>Sólido (hielo)</p></section>";
    } else if (celsius < 100) {
        estado = "<section class = \"resultados\"><p style='color: sky blue ;'>Líquido (agua)</p></section>";
    } else {
        estado = "<section class = \"resultados\"><p style='color: yellow ;'>Gaseoso (vapor)</p></section>";
    }

    document.getElementById("resultado").innerHTML =
        "<p style='color: black ;'>Temperatura: " + fahrenheit.toFixed(2) + " °F</p>";

    document.getElementById("estado").innerHTML =
        "<p style='color: black ;'>Estado del agua: " + estado + "</p>";
}
