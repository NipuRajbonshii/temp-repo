
const express = require('express');

const app = express();

app.use(express.json());
require('dotenv').config()
console.log(process.env) // remove this after you've confirmed it is working

const teas = [];
let index = 1;


app.post("/add-tea", (req, res, next) => {
  const {name, price} = req.body;
  const newTea = {id: index++, name, price};
  teas.push(newTea);
  res.status(200).send(newTea);
})

app.get("/teas", (req, res, next) => {
  res.status(200).send(teas);
})

app.get("/teas/:id", (req, res, next) => {
  const homeId = parseInt(req.params.id);
  const foundTea = teas.find(t => t.id === homeId);
  if(!foundTea){
    return res.status(200).send("Tea not found!");
  }
  res.status(200).send(foundTea);
})

app.put("/teas/:id", (req, res, next) => {
 const homeId = parseInt(req.params.id);
  const foundTea = teas.find(t => t.id === homeId);
  if(!foundTea){
    return res.status(200).send("Tea not found!");
  }
  const {name, price} = req.body;
  foundTea.name = name;
  foundTea.price = price;
  res.status(200).send(foundTea);
})

app.delete("/teas/:id", (req, res, next) => {
  const index = parseInt(req.params.id);
  if(index < 1 || index > teas.length){
    return res.status(200).send('Invalid index!');
  }
  const delTea = teas.splice(index - 1, 1);
  res.status(200).send(delTea[0]);
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port: ${PORT}`);
})