document.addEventListener('DOMContentLoaded', () => {
    // Agregar una fila inicial por defecto
    agregarFila();
    
    // Escuchar cambios en los datos del cliente para la factura real
    document.getElementById('cliente-nombre').addEventListener('input', sincronizarDatos);
    document.getElementById('cliente-ruc').addEventListener('input', sincronizarDatos);
    document.getElementById('factura-fecha').addEventListener('input', sincronizarDatos);
});

function agregarFila() {
    const cuerpo = document.getElementById('cuerpo-tabla');
    const fila = document.createElement('tr');
    
    fila.innerHTML = `
        <td><input type="text" class="desc" placeholder="Producto..."></td>
        <td><input type="number" class="cant" value="1" min="1" oninput="calcularTotales()"></td>
        <td><input type="number" class="precio" value="0" min="0" oninput="calcularTotales()"></td>
        <td class="subtotal-fila">0.00</td>
        <td><button class="btn btn-del" onclick="eliminarFila(this)">X</button></td>
    `;
    
    cuerpo.appendChild(fila);
}
// Función para agregar una nueva fila a la tabla
function agregarFila() {
    const cuerpo = document.getElementById('cuerpo-tabla');
    
    // Creamos el elemento TR
    const fila = document.createElement('tr');
    
    // Insertamos el contenido con los inputs y el botón de eliminar
    fila.innerHTML = `
        <td><input type="text" class="desc" placeholder="Nombre del producto" oninput="sincronizarDatos()"></td>
        <td><input type="number" class="cant" value="1" min="1" oninput="calcularTotales()"></td>
        <td><input type="number" class="precio" value="0" min="0" oninput="calcularTotales()"></td>
        <td class="subtotal-fila">0.00</td>
        <td><button class="btn btn-del" onclick="eliminarFila(this)">Eliminar</button></td>
    `;
    
    cuerpo.appendChild(fila);
    calcularTotales(); // Recalcular al agregar
}

// Función para eliminar la fila específica
function eliminarFila(boton) {
    // Eliminamos el abuelo del botón (el tr)
    boton.parentElement.parentElement.remove();
    calcularTotales();
}

// Función para calcular los subtotales y el total final
function calcularTotales() {
    const filas = document.querySelectorAll('#cuerpo-tabla tr');
    let subtotalGeneral = 0;

    filas.forEach(fila => {
        const cant = parseFloat(fila.querySelector('.cant').value) || 0;
        const precio = parseFloat(fila.querySelector('.precio').value) || 0;
        
        const subtotal = cant * precio;
        fila.querySelector('.subtotal-fila').innerText = subtotal.toFixed(2);
        
        subtotalGeneral += subtotal;
    });

    const iva = subtotalGeneral * 0.10;
    const total = subtotalGeneral + iva;

    // Actualizar los textos de la factura (sección de impresión)
    document.getElementById('res-subtotal').innerText = subtotalGeneral.toFixed(2);
    document.getElementById('res-iva').innerText = iva.toFixed(2);
    document.getElementById('res-total').innerText = total.toFixed(2);
    
    sincronizarDatos();
}

// Sincroniza los datos de los inputs con la vista previa de la factura
function sincronizarDatos() {
    document.getElementById('print-nombre').innerText = document.getElementById('cliente-nombre').value;
    document.getElementById('print-ruc').innerText = document.getElementById('cliente-ruc').value;
    document.getElementById('print-fecha').innerText = document.getElementById('factura-fecha').value;

    // Sincronizar la tabla de impresión
    const printDetalle = document.getElementById('print-detalle');
    printDetalle.innerHTML = '';
    
    const filas = document.querySelectorAll('#cuerpo-tabla tr');
    filas.forEach(fila => {
        const desc = fila.querySelector('.desc').value;
        const cant = fila.querySelector('.cant').value;
        const precio = fila.querySelector('.precio').value;
        const sub = fila.querySelector('.subtotal-fila').innerText;

        if(desc !== "") {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${desc}</td>
                <td class="text-right">${cant}</td>
                <td class="text-right">${precio}</td>
                <td class="text-right">${sub}</td>
            `;
            printDetalle.appendChild(tr);
        }
    });
}

// Iniciar con una fila vacía al cargar la página
window.onload = agregarFila;
function eliminarFila(boton) {
    const filas = document.querySelectorAll('#cuerpo-tabla tr');
    if (filas.length > 1) {
        boton.parentElement.parentElement.remove();
        calcularTotales();
    }
}

function calcularTotales() {
    const filas = document.querySelectorAll('#cuerpo-tabla tr');
    let subtotalGeneral = 0;
    const printDetalle = document.getElementById('print-detalle');
    printDetalle.innerHTML = ''; // Limpiar detalle de impresión

    filas.forEach(fila => {
        const cant = parseFloat(fila.querySelector('.cant').value) || 0;
        const precio = parseFloat(fila.querySelector('.precio').value) || 0;
        const desc = fila.querySelector('.desc').value;
        
        const subtotal = cant * precio;
        fila.querySelector('.subtotal-fila').innerText = subtotal.toFixed(2);
        
        subtotalGeneral += subtotal;

        // Llenar tabla de impresión simultáneamente
        if(desc.trim() !== "") {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${desc}</td>
                <td class="text-right">${cant}</td>
                <td class="text-right">${precio.toFixed(2)}</td>
                <td class="text-right">${subtotal.toFixed(2)}</td>
            `;
            printDetalle.appendChild(tr);
        }
    });

    const iva = subtotalGeneral * 0.10;
    const total = subtotalGeneral + iva;

    // Actualizar labels de resultados
    document.getElementById('res-subtotal').innerText = subtotalGeneral.toLocaleString();
    document.getElementById('res-iva').innerText = iva.toLocaleString();
    document.getElementById('res-total').innerText = total.toLocaleString();
}

function sincronizarDatos() {
    document.getElementById('print-nombre').innerText = document.getElementById('cliente-nombre').value;
    document.getElementById('print-ruc').innerText = document.getElementById('cliente-ruc').value;
    document.getElementById('print-fecha').innerText = document.getElementById('factura-fecha').value;
}