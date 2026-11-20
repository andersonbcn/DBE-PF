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

const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/leitura_magica';

const livrosIniciais = [
  {
    titulo: 'A Chave de Ébano',
    autor: 'Gustavo Lima',
    isbn: '978-85-12345-01-2',
    categoria: 'ficcao',
    preco: 49.9,
    estoque: 15,
    descricao:
      'Uma aventura misteriosa repleta de magia e segredos do passado nas profundezas de uma floresta sagrada.',
    imagem: '/imagens/a_chave_de_ebano.png',
  },
  {
    titulo: 'A Expedição Perdida de Atlântis',
    autor: 'Carlos Eduardo Fonseca',
    isbn: '978-85-12345-02-9',
    categoria: 'ficcao',
    preco: 39.9,
    estoque: 8,
    descricao:
      'A busca científica e arqueológica por uma civilização lendária esquecida no fundo do oceano Atlântico.',
    imagem: '/imagens/a_expedicao_perdida_de_atlantis.png',
  },
  {
    titulo: 'A Sabedoria dos Nômades',
    autor: 'Mariana Souza',
    isbn: '978-85-12345-03-6',
    categoria: 'nao-ficcao',
    preco: 59.9,
    estoque: 22,
    descricao:
      'Lições práticas valiosas coletadas de povos nômades reais sobre minimalismo, resiliência e a verdadeira felicidade.',
    imagem: '/imagens/a_sabedoria_dos_nomades.png',
  },
  {
    titulo: 'A Última Trilha Inca',
    autor: 'Renato Silva',
    isbn: '978-85-12345-04-3',
    categoria: 'nao-ficcao',
    preco: 54.9,
    estoque: 10,
    descricao:
      'Diário de uma expedição fascinante pelas cordilheiras dos Andes descobrindo caminhos sagrados e templos perdidos.',
    imagem: '/imagens/a_ultima_trilha_inca.png',
  },
  {
    titulo: 'Além do Horizonte',
    autor: 'Beatriz Castro',
    isbn: '978-85-12345-05-0',
    categoria: 'romance',
    preco: 44.9,
    estoque: 18,
    descricao:
      'Um romance tocante entre duas pessoas separadas por continentes que encontram no mar um elo inabalável.',
    imagem: '/imagens/alem_do_horizonte.png',
  },
  {
    titulo: 'Desperte Seu Gigante Interior',
    autor: 'Lucas Mendes',
    isbn: '978-85-12345-06-7',
    categoria: 'nao-ficcao',
    preco: 48.0,
    estoque: 25,
    descricao:
      'Estratégias práticas comprovadas para reprogramar sua mente, superar medos e atingir seus objetivos mais ambiciosos.',
    imagem: '/imagens/desperte_seu_gigante_interior.png',
  },
  {
    titulo: 'Névoa Digital',
    autor: 'Alan Turing Jr.',
    isbn: '978-85-12345-07-4',
    categoria: 'tecnologia',
    preco: 69.9,
    estoque: 12,
    descricao:
      'Uma análise profunda e intrigante sobre inteligência artificial, computação quântica e o futuro da sociedade conectada.',
    imagem: '/imagens/nevoa_digital.png',
  },
  {
    titulo: 'O Código da Mente Plena',
    autor: 'Sofia Ribeiro',
    isbn: '978-85-12345-08-1',
    categoria: 'academico',
    preco: 62.5,
    estoque: 14,
    descricao:
      'Um guia científico sobre neurociência aplicada, atenção plena e técnicas modernas para foco e clareza mental.',
    imagem: '/imagens/o_codigo_da_mente_plena.png',
  },
  {
    titulo: 'O Eco do Silêncio',
    autor: 'Fernando Pessoa Neto',
    isbn: '978-85-12345-09-8',
    categoria: 'romance',
    preco: 42.0,
    estoque: 16,
    descricao:
      'Uma reflexão poética e envolvente sobre a solidão, os laços familiares e o valor das palavras não ditas.',
    imagem: '/imagens/o_eco_do_silencio.png',
  },
  {
    titulo: 'O Enigma da Casa Verde',
    autor: 'Machado Assis Filho',
    isbn: '978-85-12345-10-4',
    categoria: 'ficcao',
    preco: 38.5,
    estoque: 20,
    descricao:
      'Uma releitura contemporânea de suspense e mistério psicológico inspirada nos clássicos da literatura brasileira.',
    imagem: '/imagens/o_enigma_da_casa_verde.png',
  },
  {
    titulo: 'O Labirinto de Astérion',
    autor: 'Helena Borges',
    isbn: '978-85-12345-11-1',
    categoria: 'infantil',
    preco: 35.0,
    estoque: 30,
    descricao:
      'Uma releitura encantadora e ilustrada da mitologia do Minotauro voltada ao público infantojuvenil.',
    imagem: '/imagens/o_labirinto_de_asterion.png',
  },
  {
    titulo: 'Synapsia',
    autor: 'Danilo Ramos',
    isbn: '978-85-12345-12-8',
    categoria: 'tecnologia',
    preco: 74.9,
    estoque: 9,
    descricao:
      'Ficção científica cyberpunk que explora interfaces cérebro-computador e os limites entre a consciência humana e digital.',
    imagem: '/imagens/synapsia.png',
  },
];

const clientesIniciais = [
  {
    nome: 'Maria do Carmo',
    cpf: '123.456.789-00',
    email: 'maria@gmail.com',
    telefone: '(53) 99999-1111',
    cep: '96000-000',
    rua: 'Rua XV de Novembro',
    numero: '123',
    complemento: 'Apto 301',
    bairro: 'Centro',
    cidade: 'Pelotas',
    estado: 'RS',
  },
  {
    nome: 'João Silva',
    cpf: '987.654.321-11',
    email: 'joao@hotmail.com',
    telefone: '(53) 98888-2222',
    cep: '96170-000',
    rua: 'Avenida Getúlio Vargas',
    numero: '456',
    complemento: '',
    bairro: 'Navegantes',
    cidade: 'São Lourenço do Sul',
    estado: 'RS',
  },
  {
    nome: 'Carlos Eduardo Fonseca',
    cpf: '456.789.123-22',
    email: 'carlos@outlook.com',
    telefone: '(51) 97777-3333',
    cep: '90000-000',
    rua: 'Rua dos Andradas',
    numero: '789',
    complemento: 'Bloco B',
    bairro: 'Centro Histórico',
    cidade: 'Porto Alegre',
    estado: 'RS',
  },
  {
    nome: 'Ana Beatriz Souza',
    cpf: '789.123.456-33',
    email: 'ana@gmail.com',
    telefone: '(53) 96666-4444',
    cep: '96200-000',
    rua: 'Rua Benjamin Constant',
    numero: '101',
    complemento: '',
    bairro: 'Porto',
    cidade: 'Rio Grande',
    estado: 'RS',
  },
];

const pedidosIniciais = [
  {
    numero: '10045',
    data: new Date('2026-07-12'),
    clienteNome: 'Maria do Carmo',
    status: 'Pendente',
    itens: [
      { titulo: 'A Chave de Ébano', preco: 49.9, quantidade: 2 },
    ],
    total: 99.8,
    observacoes: 'Entregar na portaria.',
  },
  {
    numero: '10044',
    data: new Date('2026-07-15'),
    clienteNome: 'João Silva',
    status: 'Enviado',
    itens: [
      { titulo: 'A Expedição Perdida de Atlântis', preco: 39.9, quantidade: 1 },
    ],
    total: 39.9,
    observacoes: 'Rastreio enviado por e-mail.',
  },
  {
    numero: '10043',
    data: new Date('2026-07-18'),
    clienteNome: 'Carlos Eduardo Fonseca',
    status: 'Entregue',
    itens: [
      { titulo: 'A Sabedoria dos Nômades', preco: 59.9, quantidade: 2 },
      { titulo: 'A Expedição Perdida de Atlântis', preco: 39.9, quantidade: 1 },
    ],
    total: 159.7,
    observacoes: 'Recebido pelo próprio destinatário.',
  },
  {
    numero: '10042',
    data: new Date('2026-07-20'),
    clienteNome: 'Ana Beatriz Souza',
    status: 'Cancelado',
    itens: [
      { titulo: 'A Chave de Ébano', preco: 49.9, quantidade: 1 },
    ],
    total: 49.9,
    observacoes: 'Cancelado a pedido da cliente.',
  },
];

async function executar() {
  await mongoose.connect(MONGODB_URI);
  console.log(`Conectado ao MongoDB em ${MONGODB_URI}`);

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
