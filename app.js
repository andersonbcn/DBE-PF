// Integrantes do Grupo [Polo SLS]:
// - Anderson Valadares Pinto (20251PL.TSIAD0018)
// - Antonio Carlos Davila (20251PL.TSIAD0039)
// - Leticia Heller Chioato (20251PL.TSIAD0079)
// - Thainá Farias da Silva (20251PL.TSIAD0074)

import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import express from 'express';
import mongoose from 'mongoose';

import clientesRoutes from './routes/clientes.js';
import dashboardRoutes from './routes/dashboard.js';
import livrosRoutes from './routes/livros.js';
import pedidosRoutes from './routes/pedidos.js';
import Livro from './models/Livro.js';
import Cliente from './models/Cliente.js';
import Pedido from './models/Pedido.js';
import { livrosIniciais, clientesIniciais, pedidosIniciais } from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Porta padrão 3001 (compatível com a VPS e CloudPanel sem colidir com Gitea na porta 3000)
const PORT = Number(process.env.PORT) || 3001;
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/leitura_magica';

// Configuração de View Engine EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Arquivos estáticos (imagens das capas dos livros, estilos)
app.use(express.static(path.join(__dirname, 'public')));

// Arquivos estáticos PWA (ícones, splash screens e manifest)
app.use('/icons', express.static(path.join(__dirname, 'icons')));
app.use('/splash', express.static(path.join(__dirname, 'splash')));
app.get('/manifest.json', (req, res) => res.sendFile(path.join(__dirname, 'manifest.json')));
app.get('/favicon.ico', (req, res) => res.sendFile(path.join(__dirname, 'favicon.ico')));
app.get('/sw.js', (req, res) => {
  res.setHeader('Service-Worker-Allowed', '/');
  res.setHeader('Content-Type', 'application/javascript');
  res.sendFile(path.join(__dirname, 'public', 'sw.js'));
});

// Parse de corpo de requisições de formulários HTML
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Helper global de formatação monetária disponível em todas as views
app.locals.formatarPreco = (valor) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(valor) || 0);

// Rotas da Aplicação
app.use('/', dashboardRoutes);
app.use('/', livrosRoutes);
app.use('/', clientesRoutes);
app.use('/', pedidosRoutes);

// Rota 404
app.use((req, res) => {
  res.status(404).render('erro', {
    titulo: 'Página Não Encontrada',
    paginaAtiva: '',
    codigo: 404,
    mensagem: 'O endereço que você tentou acessar não existe.',
  });
});

// Middleware Global de Tratamento de Erros 500
app.use((erro, req, res, next) => {
  console.error('Erro interno:', erro);
  res.status(500).render('erro', {
    titulo: 'Erro Interno do Servidor',
    paginaAtiva: '',
    codigo: 500,
    mensagem: 'Ocorreu um erro inesperado ao processar a requisição. Tente novamente.',
  });
});

// Popula o banco com dados iniciais se estiver vazio (usando upsert - não apaga dados existentes)
async function popularSeedSeVazio() {
  const totalLivros = await Livro.countDocuments();
  const totalClientes = await Cliente.countDocuments();
  const totalPedidos = await Pedido.countDocuments();

  if (totalLivros === 0) {
    for (const livro of livrosIniciais) {
      await Livro.updateOne(
        { isbn: livro.isbn },
        { $set: livro },
        { upsert: true }
      );
    }
    console.log(`✓ ${livrosIniciais.length} livros sincronizados.`);
  } else {
    console.log(`ℹ ${totalLivros} livros já existentes, pulando seed de livros.`);
  }

  if (totalClientes === 0) {
    for (const cliente of clientesIniciais) {
      await Cliente.updateOne(
        { email: cliente.email },
        { $set: cliente },
        { upsert: true }
      );
    }
    console.log(`✓ ${clientesIniciais.length} clientes sincronizados.`);
  } else {
    console.log(`ℹ ${totalClientes} clientes já existentes, pulando seed de clientes.`);
  }

  if (totalPedidos === 0) {
    for (const pedido of pedidosIniciais) {
      await Pedido.updateOne(
        { numero: pedido.numero },
        { $set: pedido },
        { upsert: true }
      );
    }
    console.log(`✓ ${pedidosIniciais.length} pedidos sincronizados.`);
  } else {
    console.log(`ℹ ${totalPedidos} pedidos já existentes, pulando seed de pedidos.`);
  }
}

async function iniciar() {
  await mongoose.connect(MONGODB_URI);
  console.log(`Conectado ao MongoDB com sucesso em ${MONGODB_URI}`);

  await popularSeedSeVazio();

  app.listen(PORT, () => {
    console.log(`Servidor Leitura Mágica Admin rodando na porta ${PORT}:`);
    console.log(`Local: http://localhost:${PORT}`);
    console.log(`Produção: https://dbe.tsiad.com.br`);
  });
}

iniciar().catch((erro) => {
  console.error('Falha crítica ao iniciar o servidor:', erro.message);
  process.exit(1);
});
