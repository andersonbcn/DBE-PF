// Integrantes do Grupo [Polo SLS]:
// - Anderson Valadares Pinto (20251PL.TSIAD0018)
// - Antonio Carlos Davila (20251PL.TSIAD0039)
// - Leticia Heller Chioato (20251PL.TSIAD0079)
// - Thainá Farias da Silva (20251PL.TSIAD0074)
//
// Popula o MongoDB com o acervo inicial da livraria Leitura Mágica (PI-3)
// Uso: npm run seed

import 'dotenv/config';
import mongoose from 'mongoose';

import Cliente from './models/Cliente.js';
import Livro from './models/Livro.js';
import Pedido from './models/Pedido.js';
import { livrosIniciais, clientesIniciais, pedidosIniciais } from './seedData.js';

const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/leitura_magica';

async function executar() {
  await mongoose.connect(MONGODB_URI);
  console.log(`Conectado ao MongoDB em ${MONGODB_URI}`);

  // Remove eventuais livros antigos sem imagem correspondente
  const removidos = await Livro.deleteMany({
    imagem: { $in: ['/imagens/o_jardim_das_estrelas.png', '/imagens/o_fio_da_memoria.png'] },
  });
  if (removidos.deletedCount > 0) {
    console.log(`✓ ${removidos.deletedCount} livro(s) sem capa removido(s).`);
  }

  // Inserção idempotente com upsert por chave única
  for (const livro of livrosIniciais) {
    await Livro.updateOne(
      { isbn: livro.isbn },
      { $set: livro },
      { upsert: true }
    );
  }
  console.log(`✓ ${livrosIniciais.length} livros sincronizados.`);

  for (const cliente of clientesIniciais) {
    await Cliente.updateOne(
      { email: cliente.email },
      { $set: cliente },
      { upsert: true }
    );
  }
  console.log(`✓ ${clientesIniciais.length} clientes sincronizados.`);

  for (const pedido of pedidosIniciais) {
    await Pedido.updateOne(
      { numero: pedido.numero },
      { $set: pedido },
      { upsert: true }
    );
  }
  console.log(`✓ ${pedidosIniciais.length} pedidos sincronizados.`);

  console.log('Banco de dados inicializado com sucesso!');
}

executar()
  .catch((erro) => {
    console.error('Falha no seed:', erro);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
