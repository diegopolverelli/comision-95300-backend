import dotenv from 'dotenv';
dotenv.config();

const requiredEnv = [ "MONGO_URI", "JWT_SECRET" ];
// validar que las variables de entorno requeridas estén definidas
for (const envVar of requiredEnv) {
    if (!process.env[envVar]) {
        console.error(`Error: La variable de entorno ${envVar} no está definida.`);
        process.exit(1);
    }
}
// centralizar la configuración de la aplicación
const config = {
    port: process.env.PORT || 8080,
    mongoURI: process.env.MONGO_URI,
    jwtSecret: process.env.JWT_SECRET,
    nodeEnv: process.env.NODE_ENV || 'development'
};
// podemos exportar la configuración para usarla en otros módulos
export default config