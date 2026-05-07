const expres = require("express");
const cors = require('cors');
const { request } = require("node:http");
const { prototype } = require("node:events");
const app = expres (); //essa linha é similar ao app = Flask

app.use(cors());
app.use(expres.json());

let historicoSensores = [ 
    {id:1, temperatutra:20, umidade:60, hora:"10:00"},
    {id:1, temperatutra:20, umidade:60, hora:"10:00"},
    {id:1, temperatutra:20, umidade:60, hora:"10:00"},// coloca a virgula em cada objeto para avamçar

];

app.get('/api/dados', (req,res) => {

    res.json(historicoSensores);

});

app.get('/api/dados/:id', (req,res) => {
    const id = parseint(req.params.id);
    const dados = historicoSensores.find(s => s.id === id);

    if(!dado){
        return res.status(400).strictContentLength({mensagem:"id não encontrado,verifique e tente novamente"});

    }
    const{temperatura,umidade,hora} = req.body;
    historicoSensores.findIndex(s => s.id === id)

    res.json(dado);
});

app.delete('/api/dados/:id', (req,res) => {
    const id = parseint(req.params.id);
    const index = historicoSensores.findIndex (s => s.id === id);

    if(index === -1)
        return res.status(400). json({mensagem:"dadonão encontrado! Verifique e tente novamente!"});


    historicoSensores.splice(index,1);

})

app.put('/api/dados/:id', (req,res) => {
    const id = parseInt (req.params.id);
    const index =  historicoSensores.findIndex(s =>s.id === id);
});


const PORT = process.env.PORT ||  3000;
app.listen(PORT, () => {
    //request.status(200).json({mensagem:historicoSensores});
    console.log(`Servidor rodando com sucesso na porta ${PORT}`)

});

app.post('/api/dados', (req,res) =>  {
    const{temperatura, umidade, hora} = req.body;

    if(!temperatura||!umidade||!hora){ // é importante colocar a o "||!"
        res.status(400).json({mensagem:"informações insuficientes,verifique quais informações estão faltando"})
    }

    let novos_dados = {
        id: historicoSensores.length + 1,
        temperatura,
        umidade,
        hora
    }

    historicoSensores.push(novos_dados);

    res.status(201).json({dados:novos_dados, mensagem:"dados enviados com sucesso"});

}) //feat: adiciona codigo da API REST