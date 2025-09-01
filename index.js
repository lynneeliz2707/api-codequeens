const express = require('express');
const app = express();

app.use(express.json());

//criar um array chamado "pessoas"
let pessoas = [
    {nome:'Larissa',idade:14,cor_favorita:'verde'},
    {nome:'Lynne',idade:14,cor_favorita:'azul'},
    {nome:'Gabrielly',idade:13,cor_favorita:'roxo'},
    {nome:'Jennifer',idade:21,cor_favororita:'rosa'},
    {nome:'Miriã',idade:12,cor_favorita:'amarelo'}
]
app.get('/',(req,res) => {
    res.json({ mensagem: 'API de pessoas funcionando'});
});

app.get('/pessoas',(req,res) => {
    res.json(pessoas)
});

const PORT = 3000;
app.listen(PORT, () => {
console.log(`Servidor rodando em http://localhost:${PORT}`);
});
