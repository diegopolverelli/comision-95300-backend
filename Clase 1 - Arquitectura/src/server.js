import app from './app.js'
import config from './config/index.js'
import mongoose from 'mongoose'

async function main() {
    try {
        await mongoose.connect(config.mongoURI)
        console.log('Conectado a la base de datos')
        app.listen(config.port, () => {
            console.log(`Servidor escuchando en el puerto ${config.port}`)
        })
    } catch (error) {
        console.error('Error al iniciar el servidor', error)
    }
}

main()