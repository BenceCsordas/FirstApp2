import express, { request, response } from "express";

//létrehozunk egy szerveralkalmazást:
const app = express();

//middleware-paraméter beállítás: a szerver értelmezni tudja majd a json adatokat
app.use(express.json());

app.get('/', (request, response)=>{
    response.send("a szerver küldi ezt az üzenetet!")
})
app.get('/about', (request, response)=>{
    response.send("about oldal")
})

const nr = 10
const pers = ["Anna", "Gyula", "Peti"]
const persString = pers.map(item=>`<li>${item}</li>`).join("")
//SSR
app.get('/home', (request, response)=>{
    const html = `
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>Üdvözöl a szerver!</h1>
    <p>Ezt a HTML a szerver küldi!</p>
    <p>${nr}</p>
    <ul>${persString}</ul>
</body>
</html>
    `
    response.send(html)
})


//{"id":"1","name":"Gyula"}
app.post('/data', (request, response)=>{
    
    const body = request.body //ezt küldi a kliens
    console.log("a kliens ezt küldi:", body);
    response.json({msg:"Sikeresen megkaptam az adatot!", eztKaptam:body})
})











app.use((request, response)=>{
    response.send("PAGE NOT FOUND")
})

app.listen(8000, ()=>console.log("app listening on port: 8000"))