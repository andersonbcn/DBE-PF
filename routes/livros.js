// Integrantes do Grupo [Polo SLS]:
// - Anderson Valadares Pinto (20251PL.TSIAD0018)
// - Antonio Carlos Davila (20251PL.TSIAD0039)
// - Leticia Heller Chioato (20251PL.TSIAD0079)
// - Thainá Farias da Silva (20251PL.TSIAD0074)

import express from 'express';

import Livro, { CATEGORIAS } from '../models/Livro.js';

const router = express.Router();

// Listagem geral
router.get('/livros', async (req, res, next) => {
  try {
    const livros = await Livro.find().sort({ createdAt: -1 }).lean();
    res.render('livros/lst', {
      titulo: 'Gerenciamento de Livros',
      paginaAtiva: 'livros',
      livros,
      pesquisar: '',
    });
  } catch (erro) {
    next(erro);
  }
});

// Pesquisar/Filtrar por nome (conforme ensinado na Semana 5 e 6 com RegExp)
router.post('/livros/lst', async (req, res, next) => {
  try {
    const termo = String(req.body.pesquisar || req.body.pesquisa || '').trim();
    const filtro = termo ? { titulo: new RegExp(termo, 'i') } : {};
    const livros = await Livro.find(filtro).sort({ createdAt: -1 }).lean();

    res.render('livros/lst', {
      titulo: 'Gerenciamento de Livros',
      paginaAtiva: 'livros',
      livros,
      pesquisar: termo,
    });
  } catch (erro) {
    next(erro);
  }
});

// Formulário de cadastro
router.get('/livros/add', (req, res) => {
  res.render('livros/add', {
    titulo: 'Cadastrar Novo Livro',
    paginaAtiva: 'livros',
    categorias: CATEGORIAS,
    livro: {},
    erro: null,
  });
});

// Gravar novo livro no MongoDB
router.post('/livros', async (req, res, next) => {
  try {
    const { titulo, autor, isbn, categoria, preco, estoque, descricao, imagem } =
      req.body;

    await Livro.create({
      titulo,
      autor,
      isbn,
      categoria,
      preco: Number(String(preco).replace(',', '.')),
      estoque: Number(estoque) || 0,
      descricao,
      imagem: imagem || '/imagens/livro-placeholder.png',
    });

    res.redirect('/livros');
  } catch (erro) {
    res.status(400).render('livros/add', {
      titulo: 'Cadastrar Novo Livro',
      paginaAtiva: 'livros',
      categorias: CATEGORIAS,
      livro: req.body,
      erro: erro.message || 'Erro ao cadastrar livro.',
    });
  }
});

// Preparação da Edição: busca pelo ID (findById)
router.get('/livros/edit/:id', async (req, res, next) => {
  try {
    const livro = await Livro.findById(req.params.id).lean();
    if (!livro) {
      return res.status(404).render('erro', {
        titulo: 'Livro não encontrado',
        codigo: 404,
        mensagem: 'O livro solicitado não existe no acervo.',
      });
    }

    res.render('livros/edit', {
      titulo: 'Editar Livro',
      paginaAtiva: 'livros',
      categorias: CATEGORIAS,
      livro,
      erro: null,
    });
  } catch (erro) {
    next(erro);
  }
});

// Atualização no Banco: findByIdAndUpdate
router.post('/livros/edit/:id', async (req, res, next) => {
  try {
    const { titulo, autor, isbn, categoria, preco, estoque, descricao, imagem } =
      req.body;

    await Livro.findByIdAndUpdate(
      req.params.id,
      {
        titulo,
        autor,
        isbn,
        categoria,
        preco: Number(String(preco).replace(',', '.')),
        estoque: Number(estoque) || 0,
        descricao,
        imagem: imagem || '/imagens/livro-placeholder.png',
      },
      { runValidators: true }
    );

    res.redirect('/livros');
  } catch (erro) {
    res.status(400).render('livros/edit', {
      titulo: 'Editar Livro',
      paginaAtiva: 'livros',
      categorias: CATEGORIAS,
      livro: { ...req.body, _id: req.params.id },
      erro: erro.message || 'Erro ao atualizar livro.',
    });
  }
});

// Detalhes do livro
router.get('/livros/detalhe/:id', async (req, res, next) => {
  try {
    const livro = await Livro.findById(req.params.id).lean();
    if (!livro) {
      return res.status(404).render('erro', {
        titulo: 'Livro não encontrado',
        codigo: 404,
        mensagem: 'O livro solicitado não existe no acervo.',
      });
    }

    res.render('livros/detalhe', {
      titulo: livro.titulo,
      paginaAtiva: 'livros',
      livro,
    });
  } catch (erro) {
    next(erro);
  }
});

// Exclusão: findByIdAndDelete
router.get('/livros/del/:id', async (req, res, next) => {
  try {
    await Livro.findByIdAndDelete(req.params.id);
    res.redirect('/livros');
  } catch (erro) {
    next(erro);
  }
});

export default router;
