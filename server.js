import express from 'express';
import https from 'https';
import selfsigned from 'selfsigned';
import os from 'os';

const app = express();
const PORT = 5173;

// 1. Configurar para servir os arquivos da pasta atual
app.use(express.static('.'));

// 2. Gerar certificado SSL automático (para funcionar o HTTPS no celular)
console.log("Gerando certificado de segurança temporário...");
const attrs = [{ name: 'commonName', value: 'localhost' }];
const pems = selfsigned.generate(attrs, { days: 30 });

// 3. Descobrir o IP do seu computador na rede
function getLocalIP() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}

const ip = getLocalIP();

// 4. Iniciar o servidor
https.createServer({
    key: pems.private,
    cert: pems.cert
}, app).listen(PORT, '0.0.0.0', () => {
    console.log('\nServidor AR rodando!');
    console.log(`\nNo PC:   https://localhost:${PORT}`);
    console.log(`No Celular: https://${ip}:${PORT}`);
    console.log('\n(Aceite o aviso de segurança "Não seguro" no navegador para continuar)');
});