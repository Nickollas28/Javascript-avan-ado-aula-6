const municipiosRJ = [
  COPIE_AQUI_EXATAMENTE_O_JSON_DO_RESPONSE_DO_IBGE
]

const cidadesSerranas = [
  "Petrópolis",
  "Teresópolis",
  "Nova Friburgo",
  "Cachoeiras de Macacu",
  "Santa Maria Madalena",
  "São José do Vale do Rio Preto",
  "Bom Jardim",
  "Cordeiro",
  "Cantagalo",
  "Duas Barras",
  "Macuco",
  "Trajano de Moraes",
  "Sumidouro"
]

const serrana = municipiosRJ.filter(m =>
  cidadesSerranas.includes(m.nome)
)

const lista = document.getElementById("lista")

serrana.forEach(cidade => {
  const li = document.createElement("li")
  li.textContent = cidade.nome
  lista.appendChild(li)
})
