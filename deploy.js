import { NodeSSH } from 'node-ssh';

const ssh = new NodeSSH();

async function deploy() {
  try {
    console.log('Conectando al servidor...');
    await ssh.connect({
      host: '209.126.77.41',
      username: 'root',
      password: 'rtribu8789',
    });
    console.log('¡Conectado!');

    // Crear directorios si no existen
    await ssh.execCommand('mkdir -p /root/projects/LeoJaramilloSax');
    await ssh.execCommand('mkdir -p /dbs');

    console.log('Subiendo deploy.zip a /root/projects/LeoJaramilloSax...');
    await ssh.putFile('deploy.zip', '/root/projects/LeoJaramilloSax/deploy.zip');
    
    console.log('Descomprimiendo archivos en el servidor...');
    await ssh.execCommand('apt-get install -y unzip', { cwd: '/root/projects/LeoJaramilloSax' }); // Asegurar que unzip exista
    await ssh.execCommand('unzip -o deploy.zip', { cwd: '/root/projects/LeoJaramilloSax' });
    
    console.log('Instalando dependencias en el servidor...');
    await ssh.execCommand('npm install', { cwd: '/root/projects/LeoJaramilloSax' });

    console.log('Compilando la app...');
    const buildRes = await ssh.execCommand('npm run build', { cwd: '/root/projects/LeoJaramilloSax' });
    if (buildRes.stderr) console.log(buildRes.stderr);

    console.log('Reiniciando el servidor de desarrollo en PM2...');
    await ssh.execCommand('pm2 restart LeoJaramilloSax');

    console.log('Iniciando/Reiniciando backend de pagos (Node.js) en PM2...');
    await ssh.execCommand('pm2 restart LeoBackend || pm2 start server/index.js --name LeoBackend', { cwd: '/root/projects/LeoJaramilloSax' });

    console.log('Configurando PocketBase en /dbs...');
    await ssh.execCommand('wget -q https://github.com/pocketbase/pocketbase/releases/download/v0.22.20/pocketbase_0.22.20_linux_amd64.zip -O pb.zip && unzip -o pb.zip && rm pb.zip', { cwd: '/dbs' });
    // Matar procesos anteriores de pocketbase
    await ssh.execCommand('pkill -f pocketbase');
    // Iniciar pocketbase en puerto 8090
    await ssh.execCommand('nohup ./pocketbase serve --http=0.0.0.0:8090 > pb.log 2>&1 &', { cwd: '/dbs' });

    console.log('¡Despliegue completado con éxito!');
    ssh.dispose();
  } catch (error) {
    console.error('Error durante el despliegue:', error);
    ssh.dispose();
  }
}

deploy();
