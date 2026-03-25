
let fullOp='';
let res = 0;
const operators = ['+', '-', 'x', '/'];

function handleClick(val) {
    if (val === 'CE') {
        fullOp = '';
        showNumber(0);
        return;
    }

    if (fullOp.length >= 12 && val !== '=') {
        console.warn("Límite de caracteres alcanzado");
        return; // Deja de ejecutar la función aquí
    }

    //no repetidos
    const lastChar = fullOp.slice(-1);
    if (operators.includes(lastChar) && operators.includes(val)) {
        return;
    }

    fullOp = fullOp + val;
    showNumber(fullOp);
}

function calculate() {
    try {
        // Primero reemplazamos la 'x' por '*' porque JS solo entiende '*' para multiplicar
        let operacionReal = fullOp.replace(/x/g, '*');
        
        // eval() toma el texto "5+5+10" y lo resuelve automáticamente
        res = eval(operacionReal); 

        showNumber(res);
        fullOp = res.toString();
    } catch (error) {
        showNumber("Error");
        fullOp = "";
    }
}

function showNumber(n) {
    const screen = document.getElementById("screen");
    screen.innerHTML = n || 0; //mostrar 0 al borrar y al principio
}

showNumber();