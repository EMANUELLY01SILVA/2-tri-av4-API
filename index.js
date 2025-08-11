const express = require ("express")
const app = express()
const port = 3001
app.use(express.json())
const usuarios = []
app.post('/usuarios', (req, res)=>{
    const usuario = req.body
    usuarios.push(usuario)     
    res.send("Usuário cadastro com sucesso!")
})
app.get('/usuarios', ()=>{
    res.send("Olá 3 DS!")
})


app.get('/ola', ()=>{
    res.send("Olá 3 DS!")
})
app.listen(port, ()=>{
    console.log("API rodando...")
})