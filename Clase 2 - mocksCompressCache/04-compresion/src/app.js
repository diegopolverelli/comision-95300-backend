import express from 'express';
import handlebars from 'express-handlebars'
import compress from "express-compression"
import zlib from "zlib"
const PORT=3000;

const app=express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
// app.use(compress())  // gzip
app.use(compress({brotli:{enabled:true}}))
app.use(express.static("./src/public"))
app.engine('handlebars', handlebars.engine())
app.set('view engine', 'handlebars')
app.set('views', './src/views')


app.get('/', (req,res)=>{
    res.setHeader('Content-Type','text/plain');
    res.status(200).send('OK');
})

app.get('/texto2',(req,res)=>{
    let texto2="texto muuuuuuuuuy largo".repeat(50000)

    res.setHeader('Content-Type','text/plain');
    res.status(200).send(texto2);
})


app.get('/texto1',(req,res)=>{
    let texto1="texto muuuuuuuuuy largo".repeat(50000)

    let textoComprimido=zlib.gzipSync(texto1, {level: 9})
    // let textoComprimido=zlib.brotliCompressSync(texto1, {})

    res.setHeader('Content-Type','text/plain');
    res.setHeader("Content-Encoding", "gzip")
    // res.setHeader("Content-Encoding", "br")
    res.status(200).send(textoComprimido);
})

const server=app.listen(PORT,()=>{
    console.log(`Server escuchando en puerto ${PORT}`);
});
