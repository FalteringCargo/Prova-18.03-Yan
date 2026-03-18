const express = require('express')
const app = express()
const PORT = 3000

app.use(express.static('public'))

// CLASSE
class HardwareEngine {
    gerarDados() {
        return {
            cpu: Math.floor(Math.random() * 101),
            ram: (Math.random() * 16).toFixed(2),
            temperatura: Math.floor(Math.random() * 61) + 30
        }
    }
}

// ROTA (MUITO IMPORTANTE)
app.get('/api/status', (req, res) => {
    const hardware = new HardwareEngine()
    res.json(hardware.gerarDados())
})

// SERVIDOR
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})