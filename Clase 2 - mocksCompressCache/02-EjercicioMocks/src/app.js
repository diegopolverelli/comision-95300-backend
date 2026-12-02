import express from 'express';
import mongoose from 'mongoose';
import { getTicket } from './utils/mocks.js';
import { modeloDatos } from './models/datos.model.js';
const PORT=3000;

const app=express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get('/',(req,res)=>{
    res.setHeader('Content-Type','text/plain');
    res.status(200).send('OK');
})

app.get('/api/mocks/ticket', async(req,res)=>{
    let {cantidad=50, database}=req.query

    let tickets=[]
    for(let i=0; i<cantidad; i++){
        tickets.push(getTicket())
    }

    if(database){
        tickets=await modeloDatos.insertMany(tickets)
    }

    res.setHeader('Content-Type','application/json');
    return res.status(200).json({tickets});
})

const server=app.listen(PORT,()=>{
    console.log(`Server escuchando en puerto ${PORT}`);
});

const connDB=async()=>{
    try {
        await mongoose.connect(
            "mongodb://127.0.0.1:27017",
            {
                dbName: "pruebamocks"
            }
        )
        console.log("DB conectada...!!!")
    } catch (error) {
        console.log(`Error al conectar a DB: ${error}`)
    }
}
connDB()


