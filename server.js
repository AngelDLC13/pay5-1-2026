const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

/* CLAVE SECRETA PAYPHONE (backend) */
const PAYPHONE_API_KEY = "mFfSGcFr1KtUZcFxv2OMkMGKoUmzLS_0RF_MxukaSL9mEY3FwpOiTN8mIHCSOGiwFCkQSVtgpWVxGHMNaAZ5AcS1_q7YT2DO1gso_dJggzGxRBmQr7updczcJz7gh66ZcRyznRaNnLnF7g0vcuFeUamaC1WyuaVmJVyDUhVD-JCHSeL0dGTOSIZJkfGXPgyBr0W7HEkuVLOy7CAetPuNic4M7dsPhH-LwzbJCN5VgY5uTzld5q-d97skxm9Ifto6ljWVogHMyVk2nSkynm-ae7SlQ4xzlLwhq9rPv170d3jf1x6mhbJHpbAhTdLi7r6nIB_7Ig";
const PORT = 3000;

/* CREAR PAGO */
app.post("/crear-pago", async (req, res) => {

    const paymentData = {
        amount: 100,                 // $1.00 en centavos
        amountWithoutTax: 100,
        currency: "USD",
        clientTransactionId: "PRUEBA-ISP-001",
        reference: "Pago de prueba Pruebaisp",
        email: "test@correo.com",
        phoneNumber: "0999999999"     // OBLIGATORIO
    };

    try {
        const response = await fetch(
            "https://pay.payphonetodoesposible.com/api/Links",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${PAYPHONE_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(paymentData)
            }
        );

        const data = await response.json();

        /* MOSTRAR RESPUESTA REAL DEL API */
        console.log("RESPUESTA PAYPHONE:", data);

        res.json(data);

    } catch (error) {
        console.error("ERROR PAYPHONE:", error);
        res.status(500).json({
            mensaje: "Error al crear el pago",
            detalle: error.toString()
        });
    }
});

/* URL DE RESPUESTA */
app.get("/success", (req, res) => {
    res.send("Pago procesado correctamente - Pruebaisp");
});

app.listen(PORT, () => {
    console.log(`Servidor Pruebaisp corriendo en http://localhost:${PORT}`);
});
