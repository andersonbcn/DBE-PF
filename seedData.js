// Dados iniciais para popular o MongoDB automaticamente se o banco estiver vazio
// Usado pelo app.js na inicialização para garantir que dados nunca sumam após reinicialização

export const livrosIniciais = [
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
      'Um guia científico sobre neurociência aplicada, atenção plena e desempenho cognitivo máximo.',
    imagem: '/imagens/o_codigo_da_mente_plena.png',
  },
  {
    titulo: 'O Fio da Memória',
    autor: 'Fernanda Alves',
    isbn: '978-85-12345-09-8',
    categoria: 'romance',
    preco: 47.9,
    estoque: 9,
    descricao:
      'Uma teia de lembranças entrelaçadas que revela como o passado molda quem somos hoje.',
    imagem: '/imagens/o_fio_da_memoria.png',
  },
  {
    titulo: 'O Jardim das Estrelas',
    autor: 'Pedro Henrique',
    isbn: '978-85-12345-10-4',
    categoria: 'infantil',
    preco: 34.9,
    estoque: 30,
    descricao:
      'Uma jornada encantada pelo universo infantil, descobrindo constelações e o poder da imaginação.',
    imagem: '/imagens/o_jardim_das_estrelas.png',
  },
];

export const clientesIniciais = [
  {
    nome: 'Maria do Carmo',
    cpf: '123.456.789-00',
    email: 'maria@gmail.com',
    telefone: '(53) 99999-1111',
    cep: '96010-000',
    rua: 'Rua XV de Novembro',
    numero: '123',
    complemento: 'Apto 101',
    bairro: 'Centro',
    cidade: 'São Lourenço do Sul',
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

export const pedidosIniciais = [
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