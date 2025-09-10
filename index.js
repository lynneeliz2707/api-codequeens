const express = require('express');
const app = express();

app.use(express.json());

//criar um array chamado "pessoas"
//banco de dados local 
let pessoas = [
    { nome: 'maria', idade: 14, animalfavorito: 'coelho', id: 1 },
    { nome: 'eduarda', idade: 13, animalfavorito: 'girafa', id: 2 },
    { nome: 'laura', idade: 14, animalfavorito: 'gato', id: 3 },
    { nome: 'gabi', idade: 21, animalfavorito: 'cachorro', id: 4 },
    { nome: 'ana laura', idade: 14, animalfavorito: 'pantera', id: 5 },
]

//Endpoint 1 do tipo GET rota = 'http://localhost:3000/'
app.get('/', (req, res) => {
    res.json({ mensagem: 'API de pessoas funcionando' });
});

//Endpoint 2 do tipo POST rota = 'http://localhost:3000/pessoas'
app.post('/pessoas', (req, res) => {
    const { nome, idade, animalfavorito } = req.body;
    const newUser = {
        id: pessoas.length + 1,
        nome,
        idade,
        animalfavorito
    };
    console.log("novos dados:", newUser)
    pessoas.push(newUser);
    res.status(201).json(newUser);//codogo de criacao com sucesso
});

//Endpoint 3 do tipo GET rota = 'http://localhost:3000/pessoasnbmi
app.get('/pessoas', (req, res) => {
    res.json(pessoas)
});

app.get('/totalPessoas', (req, res) => {
    console.log("REQUISIÇÃO: ", req)
    console.log("\n\nRESPONSE: ", res)

    res.json({data: pessoas.length})
});

//Endpoint 4 do tipo GET rota = 'http://localhost:3000/pessoas/1'
app.get('/pessoas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const pessoa = pessoas.find(p => p.id === id);

    if (!pessoa) {
        return res.status(404).json({ mensagem: 'Pessoas não encontrada' });
    }   
res.json(pessoa);
});

//Endpoint 5 do tipo PUT/PATCH rota = 'http://localhost:3000/pessoas/1'
app.put('/pessoa/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log("ID: ", id)

    const pessoa = pessoas.find(p => p.id === id);
    console.log("PESSOA: ", pessoa)

    if(!pessoa) {
        return res.status(404).json({ mensagem: 'Pessoas não encontradas' });
    }

    const novaPessoa = req.body;
    console.log("ANTIGA PESSOA: ", pessoa)
    console.log("NOVA PESSOA: ", novaPessoa)

    pessoa.nome = novaPessoa.nome
    pessoa.animalfavorito = novaPessoa.animalfavorito
    pessoa.idade = novaPessoa.idade

    pessoas[pessoa.id - 1] = pessoa

    console.log("PESSOAS: ", pessoas)
    res.json(pessoas);
})

app.put('/pessoas/:id',(req, res) =>{
    pessoas[id] = req.body
    console.log(pessoas[1])
})

app.delete('/pessoas/:id',(req, res) =>{
    const id = parseInt(req.params.id);
    console.log("ID: ", id)

    const pessoa = pessoas.findIndex(p => p.id === id);
    console.log("PESSOA: ", pessoa)

    if(pessoa <= -1) {
        return res.status(404).json({ mensagem: 'Pessoas não encontradas' });
    }

    pessoas.splice(pessoa, 1);
    console.log(pessoas);
    res.json(pessoas);

})

let bebidas = [
    {nome:'suco de laranja',dataDeFabricacao:'01/09/2025',litros:'2L',id:1},
    {nome:'suco de uva',dataDeFabricacao:'03/09/2025',litros:'1,5L',id:2},
    {nome:'suco de maracujá',dataDeFabricacao:'06/09/2025',litros:'1L',id:3},
    {nome:'suco de abacaxi',dataDeFabricacao:'09/09/2025',litros:'500ml',id:4},
    {nome:'suco de manga',dataDeFabricacao:'10/09/2025',litros:'300ml',id:5}
]

app.get('/bebidas', (req, res) => {
    if(bebidas.length === 0){
        res.status(404).json({
            status: 404,
            error: "NOT_FOUND",
            message: 'Informações não encontradas.'
        });
    }
    res.json(bebidas);
});

app.post('/bebidas', (req, res) => {
    const { nome, dataDeFabricacao,  litros} = req.body;
    const newUser = {
        nome,
        dataDeFabricacao,
        litros,
        id: bebidas.length + 1
    };
    console.log("novos dados:", newUser)
    bebidas.push(newUser);
    res.status(201).json(newUser);//codigo de criacao com sucesso

});

app.get('/bebidas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const bebida = bebidas.find(b => b.id === id);

    if (!bebida) {
        return res.status(404).json({ mensagem: 'Bebida não encontrada' });
    }   
res.json(bebida);
});

app.put('/bebidas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log("ID: ", id)

    const bebida = bebidas.find(b => b.id === id);
    console.log("BEBIDA: ", bebida)

    if(!bebida) {
        return res.status(404).json({ mensagem: 'bebidas não encontradas' });
    }

    const novaBebida = req.body;
    console.log("ANTIGA BEBIDA: ", bebida)
    console.log("NOVA BEBIDA: ", novaBebida)

    if(novaBebida.nome){//o '!' verifica se 'novaBebida.nome' está vazio,por isso que não usamos o '!',pq queremos ver se ela está cheia
        bebida.nome = novaBebida.nome
    }
    if(novaBebida.dataDeFabricacao){
        bebida.dataDeFabricacao = novaBebida.dataDeFabricacao
    }
    if(novaBebida.litros){
    bebida.litros = novaBebida.litros
    }

    bebidas[bebida.id - 1] = bebida

    console.log("BEBIDAS: ", bebidas)
    res.json(bebidas);
})

app.put('/bebidas/:id',(req, res) =>{
    bebidas[id] = req.body
    console.log(bebidas[1])
})

app.delete('/bebidas/:id',(req, res) =>{
    const id = parseInt(req.params.id);
    console.log("ID: ", id)

    const bebida = bebidas.findIndex(p => p.id === id);
    console.log("BEBIDA: ", bebida)

    if(bebida <= -1) {
        return res.status(404).json({ mensagem: 'Bebidas não encontradas' });
    }

    bebidas.splice(bebida, 1);
    console.log(bebidas);
    res.json(bebidas);

})

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT} `);
});
//npm i express
//node index.js