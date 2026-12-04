// Figuras disponibles en R^2 (puedes modificar los vértices aquí fácilmente)
const figuras = {
    flecha: [
        { nombre: "A", x: 1, y: 1 },
        { nombre: "B", x: 3, y: 1 },
        { nombre: "C", x: 2, y: 3 },
        { nombre: "D", x: 2, y: 2 }
    ],
    cuadrado: [
        { nombre: "A", x: 1, y: 1 },
        { nombre: "B", x: 3, y: 1 },
        { nombre: "C", x: 3, y: 3 },
        { nombre: "D", x: 1, y: 3 }
    ],
    triangulo: [
        { nombre: "A", x: 1, y: 0 },
        { nombre: "B", x: 3, y: 0 },
        { nombre: "C", x: 2, y: 2 }
    ]
};

let puntosOriginales = figuras.flecha;

// Multiplica dos matrices 2x2: B * A (aplica primero A y luego B)
function multiplicarMatrices(B, A) {
    return [
        [B[0][0] * A[0][0] + B[0][1] * A[1][0], B[0][0] * A[0][1] + B[0][1] * A[1][1]],
        [B[1][0] * A[0][0] + B[1][1] * A[1][0], B[1][0] * A[0][1] + B[1][1] * A[1][1]]
    ];
}

// Multiplica una matriz 2x2 por un vector (x, y)
function aplicarMatriz(M, punto) {
    return {
        nombre: punto.nombre + "'",
        x: M[0][0] * punto.x + M[0][1] * punto.y,
        y: M[1][0] * punto.x + M[1][1] * punto.y
    };
}

// Formatea números para evitar -0.00
function fmt(num) {
    const limpio = Math.abs(num) < 1e-9 ? 0 : num;
    return Number.isInteger(limpio) ? limpio.toString() : limpio.toFixed(2);
}

// Da formato visual a una matriz 2x2
function textoMatriz(M) {
    return `[ ${fmt(M[0][0]).padStart(5)}  ${fmt(M[0][1]).padStart(5)} ]\n` +
           `[ ${fmt(M[1][0]).padStart(5)}  ${fmt(M[1][1]).padStart(5)} ]`;
}

// Calcula la inversa de una matriz 2x2 si det != 0
function calcularInversaTexto(M) {
    const det = M[0][0] * M[1][1] - M[0][1] * M[1][0];
    if (Math.abs(det) < 1e-9) {
        return "No tiene inversa\n(det(A) = 0)";
    }
    const inv = [
        [M[1][1] / det, -M[0][1] / det],
        [-M[1][0] / det, M[0][0] / det]
    ];
    return textoMatriz(inv);
}

function cambiarFigura() {
    const sel = document.getElementById("figura").value;
    puntosOriginales = figuras[sel];
    calcular();
}

function calcular() {
    const opcion = document.getElementById("opcion").value;
    const rad45 = Math.PI / 4;

    // Matrices base
    const I = [[1, 0], [0, 1]];
    const R90 = [[0, -1], [1, 0]];
    const R45 = [[Math.cos(rad45), -Math.sin(rad45)], [Math.sin(rad45), Math.cos(rad45)]];
    const Fx = [[1, 0], [0, -1]];
    const Fy = [[-1, 0], [0, 1]];
    const Fyx = [[0, 1], [1, 0]];

    let M = I;
    let puntosTransformados = [];
    let textoTeoria = "";

    if (opcion === "traslacion") {
        // Caso NO lineal: T(x, y) = (x + 2, y)
        puntosTransformados = puntosOriginales.map(p => ({
            nombre: p.nombre + "'",
            x: p.x + 2,
            y: p.y
        }));
        document.getElementById("matrizTxt").textContent = "No existe matriz 2x2\n(No es lineal)";
        document.getElementById("inversaTxt").textContent = "No aplica\nT(0,0) = (2,0) ≠ (0,0)";
        textoTeoria = "<b>Transformación NO lineal (5.1):</b><br>No cumple T(0,0) = (0,0), por lo que no puede representarse como A·v.";
    } else {
        switch (opcion) {
            case "identidad":
                M = I;
                textoTeoria = "<b>Identidad:</b> ker(T) = {(0,0)} (nulidad = 0) | Im(T) = ℝ² (rango = 2).";
                break;
            case "rot90":
                M = R90;
                textoTeoria = "<b>Rotación 90°:</b> Isometría invertible. ker(T) = {(0,0)}, Im(T) = ℝ² (rango + nulidad = 2).";
                break;
            case "rot45":
                M = R45;
                textoTeoria = "<b>Rotación 45°:</b> Gira cada vector π/4 rad. ker(T) = {(0,0)}, Im(T) = ℝ².";
                break;
            case "refX":
                M = Fx;
                textoTeoria = "<b>Reflexión eje X:</b> Invierte el signo de y. Su inversa es ella misma (Fx⁻¹ = Fx).";
                break;
            case "refY":
                M = Fy;
                textoTeoria = "<b>Reflexión eje Y:</b> Invierte el signo de x. ker(T) = {(0,0)}, Im(T) = ℝ².";
                break;
            case "refYX":
                M = Fyx;
                textoTeoria = "<b>Reflexión y = x:</b> Intercambia coordenadas (x, y) → (y, x).";
                break;
            case "dilatacion":
                M = [[1.5, 0], [0, 1.5]];
                textoTeoria = "<b>Dilatación (k = 1.5):</b> Aumenta el tamaño 50%. ker(T) = {(0,0)}, Im(T) = ℝ².";
                break;
            case "contraccion":
                M = [[0.5, 0], [0, 0.5]];
                textoTeoria = "<b>Contracción (k = 0.5):</b> Reduce la figura a la mitad. ker(T) = {(0,0)}, Im(T) = ℝ².";
                break;
            case "cero":
                M = [[0, 0], [0, 0]];
                textoTeoria = "<b>Factor k = 0:</b> Todo ℝ² va al origen. ker(T) = ℝ² (nulidad = 2), Im(T) = {(0,0)} (rango = 0).";
                break;
            case "proyX":
                M = [[1, 0], [0, 0]];
                textoTeoria = "<b>Proyección eje X:</b> ker(T) = {(0, y)} (eje Y, nulidad = 1) | Im(T) = {(x, 0)} (eje X, rango = 1).";
                break;
            case "comp1":
                M = multiplicarMatrices(Fx, R90);
                textoTeoria = "<b>Composición Fx · R90:</b> Primero rota 90° y luego refleja en X. Observa que es distinta a R90 · Fx.";
                break;
            case "comp2":
                M = multiplicarMatrices(R90, Fx);
                textoTeoria = "<b>Composición R90 · Fx:</b> Primero refleja en X y luego rota 90°. El orden altera el producto.";
                break;
        }

        puntosTransformados = puntosOriginales.map(p => aplicarMatriz(M, p));
        document.getElementById("matrizTxt").textContent = textoMatriz(M);
        document.getElementById("inversaTxt").textContent = calcularInversaTexto(M);
    }

    document.getElementById("infoTeoria").innerHTML = textoTeoria;
    actualizarTabla(puntosOriginales, puntosTransformados);
    dibujarPlano(puntosOriginales, puntosTransformados, opcion === "traslacion" ? null : M);
}

function actualizarTabla(orig, trans) {
    const tbody = document.getElementById("tablaPuntos");
    tbody.innerHTML = "";

    for (let i = 0; i < orig.length; i++) {
        const fila = `
            <tr>
                <td><b>${orig[i].nombre}</b></td>
                <td>(${fmt(orig[i].x)}, ${fmt(orig[i].y)})</td>
                <td style="color: #dc2626; font-weight: bold;">(${fmt(trans[i].x)}, ${fmt(trans[i].y)})</td>
            </tr>
        `;
        tbody.innerHTML += fila;
    }
}

function dibujarPlano(orig, trans, M) {
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");
    const ancho = canvas.width;
    const alto = canvas.height;
    const centroX = ancho / 2;
    const centroY = alto / 2;
    const escala = 45; // 45 píxeles = 1 unidad

    ctx.clearRect(0, 0, ancho, alto);

    // 1. Cuadrícula
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    for (let x = -6; x <= 6; x++) {
        ctx.beginPath();
        ctx.moveTo(centroX + x * escala, 0);
        ctx.lineTo(centroX + x * escala, alto);
        ctx.stroke();
    }
    for (let y = -6; y <= 6; y++) {
        ctx.beginPath();
        ctx.moveTo(0, centroY - y * escala);
        ctx.lineTo(ancho, centroY - y * escala);
        ctx.stroke();
    }

    // 2. Ejes principales X e Y
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, centroY);
    ctx.lineTo(ancho, centroY);
    ctx.moveTo(centroX, 0);
    ctx.lineTo(centroX, alto);
    ctx.stroke();

    // Números en los ejes
    ctx.fillStyle = "#475569";
    ctx.font = "11px Arial";
    for (let i = -5; i <= 5; i++) {
        if (i !== 0) {
            ctx.fillText(i, centroX + i * escala - 3, centroY + 14);
            ctx.fillText(i, centroX + 6, centroY - i * escala + 4);
        }
    }

    // 3. Dibujar polígono
    function trazarPoligono(puntos, colorBorde, colorRelleno) {
        if (puntos.length === 0) return;
        ctx.beginPath();
        puntos.forEach((p, idx) => {
            const px = centroX + p.x * escala;
            const py = centroY - p.y * escala;
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fillStyle = colorRelleno;
        ctx.fill();
        ctx.strokeStyle = colorBorde;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Puntos y etiquetas
        puntos.forEach(p => {
            const px = centroX + p.x * escala;
            const py = centroY - p.y * escala;
            ctx.beginPath();
            ctx.arc(px, py, 4, 0, Math.PI * 2);
            ctx.fillStyle = colorBorde;
            ctx.fill();
            ctx.fillText(p.nombre, px + 6, py - 6);
        });
    }

    trazarPoligono(orig, "#2563eb", "rgba(37, 99, 235, 0.15)");
    trazarPoligono(trans, "#dc2626", "rgba(220, 38, 38, 0.18)");

    // 4. Vectores base transformados T(e1) y T(e2) (columnas de M)
    if (M) {
        dibujarVector(ctx, centroX, centroY, escala, M[0][0], M[1][0], "#16a34a", "T(e1)");
        dibujarVector(ctx, centroX, centroY, escala, M[0][1], M[1][1], "#059669", "T(e2)");
    }
}

function dibujarVector(ctx, cx, cy, escala, vx, vy, color, etiqueta) {
    if (Math.abs(vx) < 1e-6 && Math.abs(vy) < 1e-6) return;
    const x2 = cx + vx * escala;
    const y2 = cy - vy * escala;

    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.font = "bold 11px Arial";
    ctx.fillText(etiqueta, x2 + 5, y2 - 5);
}

// Ejecutar al cargar la página
window.onload = calcular;
