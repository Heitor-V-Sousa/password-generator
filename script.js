const btn = document.getElementById("btn")
const senha = document.getElementById("senha")
const copiarBtn = document.getElementById("copiar")

const formLow = document.getElementById("formLow")
const formTall = document.getElementById("formTall")
const formNum = document.getElementById("formNum")
const formSim = document.getElementById("formSim")

btn.addEventListener("click", gerarSenha)

function gerarSenha(){
    copiarBtn.textContent = "Copiar"

    var minusculas = "abcdefghijklmnopqrstuvwxyz"
    var maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    var numeros = "1234567890"
    var simbulos = "!@#$%&*"
    
    var caracteres = ""
    var senhaGerada = ""
    
    if (formLow.checked){
        caracteres += minusculas
    }

    if (formTall.checked){
        caracteres += maiusculas
    }

    if (formNum.checked){
        caracteres += numeros
    }

    if (formSim.checked){
        caracteres += simbulos
    }

    if (caracteres === ""){
        senha.textContent = "Selecione pelo menos uma opção!"
        copiarBtn.style.display = "none"
        copiarBtn.disabled = true
        return
    }

    for (let i = 0; i < 12; i++){
        let indice = Math.floor(Math.random() * caracteres.length)
        senhaGerada += caracteres[indice]
    }

    senha.textContent = senhaGerada
    copiarBtn.style.display = "block"
    copiarBtn.disabled = false
}

copiarBtn.addEventListener("click", copiarSenha)

function copiarSenha(){
    if (!senha.textContent || senha.textContent === "Selecione pelo menos uma opção!") return

    navigator.clipboard.writeText(senha.textContent)
    copiarBtn.textContent = "Copiado!"

    setTimeout(() => {
        copiarBtn.textContent = "Copiar"
    }, 1500)
}