const express = require('express');
const PORT = 3000;

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(express.static("./public", {}))

app.use(express.static("./public", {
    maxAge: 1000 * 60 * 60 * 24, // 1 dia "1d", "30m"
    setHeaders: (res, path, stat) => {
        console.log(`Path del contenido estático: ${path}`)
        console.log(`Stat de ${path}: ${JSON.stringify(stat)}`)

        if (path.endsWith(".html")) {
            res.setHeader("Cache-Control", "max-age=10")
        }else{
            const horasDesdeModificacion = (Date.now() - stat.mtimeMs) / (1000 * 60 * 60);
    
            if (horasDesdeModificacion < 1) {
                res.setHeader("Cache-Control", "public, max-age=60");
            } else {
                res.setHeader("Cache-Control", "public, max-age=86400");
            }
    
            const unMB = 1 * 1024 * 1024;
            if (stat.size > unMB) {
                res.setHeader("Content-Disposition", "attachment");
            }
        }
    }
}))
app.use(
    (req, res, next) => {
        res.success = (data) => {
            res.setHeader("Cache-Control", "public, max-age=10")
            res.status(200).json(
                { status: 'OK', message: data }
            )
        }

        res.badrequest = (error) => {
            // res.setHeader("Cache-Control", "no-store")
            res.status(400).json(
                { status: 'Bad Request', error }
            )
        }

        res.unauthorized = (error) => {
            res.setHeader("Cache-Control", "no-store")
            res.status(401).json(
                { status: 'Unauthorized', error }
            )
        }


        next()
    },
)

app.get(
    '/',
    (req, res) => {
        console.log(`Ejecuta ruta home...!!!`)


        res.setHeader('Content-Type', 'text/plain');
        res.success("Prueba...!!!")
    }
)



const server = app.listen(PORT, () => {
    console.log(`Server escuchando en puerto ${PORT}`);
});
