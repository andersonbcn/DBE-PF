// Integrantes do Grupo [Polo SLS]:
// - Anderson Valadares Pinto (20251PL.TSIAD0018)
// - Antonio Carlos Davila (20251PL.TSIAD0039)
// - Leticia Heller Chioato (20251PL.TSIAD0079)
// - Thainá Farias da Silva (20251PL.TSIAD0074)

import express from 'express';

import Cliente from '../models/Cliente.js';

const router = express.Router();

// Listagem de clientes
router.get('/clientes', async (req, res, next) => {
  try {
    const clientes = await Cliente.find().sort({ createdAt: -1 }).lean();
    res.render('clientes/lst', {
      titulo: 'Gerenciamento de Clientes',
      paginaAtiva: 'clientes',
      clientes,
      pesquisar: '',
    });
  } catch (erro) {
    next(erro);
  }
});

// Pesquisar/Filtrar por nome com RegExp
router.post('/clientes/lst', async (req, res, next) => {
  try {
    const termo = String(req.body.pesquisar || req.body.pesquisa || '').trim();
    const filtro = termo ? { nome: new RegExp(termo, 'i') } : {};
    const clientes = await Cliente.find(filtro).sort({ createdAt: -1 }).lean();

    res.render('clientes/lst', {
      titulo: 'Gerenciamento de Clientes',
      paginaAtiva: 'clientes',
      clientes,
      pesquisar: termo,
    });
  } catch (erro) {
    next(erro);
  }
});

// Formulário de cadastro
router.get('/clientes/add', (req, res) => {
  res.render('clientes/add', {
    titulo: 'Cadastrar Novo Cliente',
    paginaAtiva: 'clientes',
    cliente: {},
    erro: null,
  });
});

// Gravar novo cliente no MongoDB
router.post('/clientes', async (req, res, next) => {
  try {
    await Cliente.create(req.body);
    res.redirect('/clientes');
  } catch (erro) {
    res.status(400).render('clientes/add', {
      titulo: 'Cadastrar Novo Cliente',
      paginaAtiva: 'clientes',
      cliente: req.body,
      erro: erro.message || 'Erro ao cadastrar cliente.',
    });
  }
});

// Preparação da Edição: findById
router.get('/clientes/edit/:id', async (req, res, next) => {
  try {
    const cliente = await Cliente.findById(req.params.id).lean();
    if (!cliente) {
      return res.status(404).render('erro', {
        titulo: 'Cliente não encontrado',
        codigo: 404,
        mensagem: 'O cliente solicitado não foi localizado.',
      });
    }

    res.render('clientes/edit', {
      titulo: 'Editar Cliente',
      paginaAtiva: 'clientes',
      cliente,
      erro: null,
    });
  } catch (erro) {
    next(erro);
  }
});

// Atualização no Banco: findByIdAndUpdate
router.post('/clientes/edit/:id', async (req, res, next) => {
  try {
    await Cliente.findByIdAndUpdate(req.params.id, req.body, {
      runValidators: true,
    });
    res.redirect('/clientes');
  } catch (erro) {
    res.status(400).render('clientes/edit', {
      titulo: 'Editar Cliente',
      paginaAtiva: 'clientes',
      cliente: { ...req.body, _id: req.params.id },
      erro: erro.message || 'Erro ao atualizar dados do cliente.',
    });
  }
});

// Detalhes do cliente
router.get('/clientes/detalhe/:id', async (req, res, next) => {
  try {
    const cliente = await Cliente.findById(req.params.id).lean();
    if (!cliente) {
      return res.status(404).render('erro', {
        titulo: 'Cliente não encontrado',
        codigo: 404,
        mensagem: 'O cliente solicitado não foi localizado.',
      });
    }

    res.render('clientes/detalhe', {
      titulo: cliente.nome,
      paginaAtiva: 'clientes',
      cliente,
    });
  } catch (erro) {
    next(erro);
  }
});

// Exclusão: findByIdAndDelete
router.get('/clientes/del/:id', async (req, res, next) => {
  try {
    await Cliente.findByIdAndDelete(req.params.id);
    res.redirect('/clientes');
  } catch (erro) {
    next(erro);
  }
});

export default router;
