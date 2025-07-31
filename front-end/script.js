'use strict'

const fotos = []
const indiceAtual = 0

async function carregarFotos() {
  try {
    const resposta = await fetch("http://localhost:3000/fotos")
    fotos = await resposta.json()
    mostrarFoto(indiceAtual)
  } catch (erro) {
    console.error("Erro ao carregar fotos:", erro)
  }
}

function mostrarFoto(indice) {
    const foto = fotos[indice]
    const imgElement = document.getElementById("foto")
    const descricao = document.getElementById("descricao")
    const data = document.getElementById("data")
  
    imgElement.classList.remove("fade-in")
    imgElement.classList.add("fade-out")
  
    imgElement.addEventListener("animationend", function onFadeOut() {
      imgElement.src = foto.imagem
      descricao.textContent = foto.legenda
      data.textContent = foto.data
  
      imgElement.classList.remove("fade-out")
      imgElement.classList.add("fade-in")
  
      imgElement.removeEventListener("animationend", onFadeOut)
    })
  }

document.getElementById("next").addEventListener("click", () => {
  indiceAtual = (indiceAtual + 1) % fotos.length
  mostrarFoto(indiceAtual)
})

document.getElementById("prev").addEventListener("click", () => {
  indiceAtual = (indiceAtual - 1 + fotos.length) % fotos.length
  mostrarFoto(indiceAtual)
})

window.onload = carregarFotos

setInterval(() => {
    if (fotos.length > 0) {
      indiceAtual = (indiceAtual + 1) % fotos.length;
      mostrarFoto(indiceAtual);
    }
}, 5000);