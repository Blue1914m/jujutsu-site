function pesquisar() {
    var personagem = window.document.getElementById('txt1').value
    personagem = personagem.trim().toUpperCase()
    var res = window.document.getElementById('res')
   if (personagem.length == 0) {
    window.alert('[ERRO] Verique os dados e tente novamente.')
   }  else {
    var img = document.createElement('img')
    var texto = document.createElement('div')
    var card = document.createElement('div')
    img.setAttribute('id', 'foto')
   if (personagem == 'SUKUNA') {
    img.setAttribute('src', 'sukuna.png')
    document.body.style.background = 'rgb(255, 214, 80)'
    texto.innerHTML = `
    <h2>Ryomen Sukuna<h2>
    <p>Idade: 1000+ anos</p>
    <p>Título: Rei das Maldições</p>
    `
    res.innerHTML = `Você escolheu o <strong>${personagem}</strong>!`
   } else if (personagem == 'GOJO') {
    img.setAttribute('src', 'gojo.png')
    document.body.style.background = 'rgb(196, 196, 196)'
    texto.innerHTML = `
    <h2>Satoru Gojo<h2>
    <p>Idade: 28 anos</p>
    <p>Título: Feiticeiro mais forte</p>
    `
    res.innerHTML = `Você escolheu o <strong>${personagem}</strong>!`
   }
}
    res.appendChild(img)
    res.appendChild(texto)
}
