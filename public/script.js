// Classe base
class ComponenteMonitor {
    constructor(id) {
        this.elemento = document.getElementById(id)
    }
}

// Classe filha
class CardHardware extends ComponenteMonitor {
    atualizarInterface(valor, tipo) {
        const valorElemento = this.elemento.querySelector('.valor')

        // coloca valor na tela
        valorElemento.innerText = valor

        // remove alerta
        this.elemento.classList.remove("alerta-critico")

        // regra de alerta
        if ((tipo === "cpu" && valor > 90) ||
            (tipo === "temperatura" && valor > 75)) {

            this.elemento.classList.add("alerta-critico")
        }
    }
}

// criar cards
const cpuCard = new CardHardware("cpu")
const ramCard = new CardHardware("ram")
const tempCard = new CardHardware("temp")

// função principal
async function atualizarDados() {
    const resposta = await fetch('/api/status')
    const dados = await resposta.json()

    // ATUALIZAÇÃO CORRETA
    cpuCard.atualizarInterface(dados.cpu, "cpu")
    ramCard.atualizarInterface(dados.ram, "ram")
    tempCard.atualizarInterface(dados.temperatura, "temperatura")
}

// chama na hora
atualizarDados()

// atualiza a cada 2 segundos
setInterval(atualizarDados, 2000)