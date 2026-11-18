// Integrantes do Grupo [Polo SLS]:
// - Anderson Valadares Pinto (20251PL.TSIAD0018)
// - Antonio Carlos Davila (20251PL.TSIAD0039)
// - Leticia Heller Chioato (20251PL.TSIAD0079)
// - Thainá Farias da Silva (20251PL.TSIAD0074)

import express from 'express';

import Cliente from '../models/Cliente.js';
import Livro from '../models/Livro.js';
import Pedido, { STATUS_PEDIDO } from '../models/Pedido.js';

const router = express.Router();

// Listagem de pedidos
router.get('/pedidos', async (req, res, next) => {
  try {
    const pedidos = await Pedido.find().sort({ createdAt: -1 }).lean();
    res.render('pedidos/lst', {
      titulo: 'Controle de Pedidos',
      paginaAtiva: 'pedidos',
      pedidos,
      pesquisar: '',
    });
  } catch (erro) {
    next(erro);
  }
});

// Pesquisar/Filtrar por nome do cliente ou status com RegExp
router.post('/pedidos/lst', async (req, res, next) => {
  try {
    const termo = String(req.body.pesquisar || req.body.pesquisa || '').trim();
    const filtro = termo
      ? {
          $or: [
            { clienteNome: new RegExp(termo, 'i') },
            { status: new RegExp(termo, 'i') },
            { numero: new RegExp(termo, 'i') },
          ],
        }
      : {};
    const pedidos = await Pedido.find(filtro).sort({ createdAt: -1 }).lean();

    res.render('pedidos/lst', {
      titulo: 'Controle de Pedidos',
      paginaAtiva: 'pedidos',
      pedidos,
      pesquisar: termo,
    });
  } catch (erro) {
    next(erro);
  }
});

// Formulário de novo pedido
router.get('/pedidos/add', async (req, res, next) => {
  try {
    const clientes = await Cliente.find().sort({ nome: 1 }).lean();
    const livros = await Livro.find().sort({ titulo: 1 }).lean();

    res.render('pedidos/add', {
      titulo: 'Registrar Novo Pedido',
      paginaAtiva: 'pedidos',
      clientes,
      livros,
      statusDisponiveis: STATUS_PEDIDO,
      pedido: {},
      erro: null,
    });
  } catch (erro) {
    next(erro);
  }
});

// Gravar novo pedido
router.post('/pedidos', async (req, res, next) => {
  try {
    const { clienteNome, livroTitulo, precoUnitario, quantidade, status, observacoes } =
      req.body;

    const precoNum = Number(String(precoUnitario).replace(',', '.')) || 0;
    const qtdNum = Number(quantidade) || 1;
    const total = precoNum * qtdNum;

    // Gerador de número sequencial / timestamp
    const numero = `PED-${Date.now().toString().slice(-6)}`;

    await Pedido.create({
      numero,
      clienteNome,
      status: status || 'Pendente',
      itens: [
        {
          titulo: livroTitulo,
          preco: precoNum,
          quantidade: qtdNum,
        },
      ],
      total,
      observacoes,
    });

    res.redirect('/pedidos');
  } catch (erro) {
    const clientes = await Cliente.find().sort({ nome: 1 }).lean();
    const livros = await Livro.find().sort({ titulo: 1 }).lean();

    res.status(400).render('pedidos/add', {
      titulo: 'Registrar Novo Pedido',
      paginaAtiva: 'pedidos',
      clientes,
      livros,
      statusDisponiveis: STATUS_PEDIDO,
      pedido: req.body,
      erro: erro.message || 'Erro ao registrar pedido.',
    });
  }
});

// Preparação da Edição: findById
router.get('/pedidos/edit/:id', async (req, res, next) => {
  try {
    const pedido = await Pedido.findById(req.params.id).lean();
    if (!pedido) {
      return res.status(404).render('erro', {
        titulo: 'Pedido não encontrado',
        codigo: 404,
        mensagem: 'O pedido solicitado não foi localizado no sistema.',
      });
    }

    res.render('pedidos/edit', {
      titulo: `Editar Pedido #${pedido.numero}`,
      paginaAtiva: 'pedidos',
      statusDisponiveis: STATUS_PEDIDO,
      pedido,
      erro: null,
    });
  } catch (erro) {
    next(erro);
  }
});

// Atualização no Banco: findByIdAndUpdate
router.post('/pedidos/edit/:id', async (req, res, next) => {
  try {
    const { status, observacoes, total } = req.body;

    await Pedido.findByIdAndUpdate(
      req.params.id,
      {
        status,
        observacoes,
        total: Number(String(total).replace(',', '.')),
      },
      { runValidators: true }
    );

    res.redirect('/pedidos');
  } catch (erro) {
    res.status(400).render('pedidos/edit', {
      titulo: 'Editar Pedido',
      paginaAtiva: 'pedidos',
      statusDisponiveis: STATUS_PEDIDO,
      pedido: { ...req.body, _id: req.params.id },
      erro: erro.message || 'Erro ao atualizar pedido.',
    });
  }
});

// Detalhes do pedido
router.get('/pedidos/detalhe/:id', async (req, res, next) => {
  try {
    const pedido = await Pedido.findById(req.params.id).lean();
    if (!pedido) {
      return res.status(404).render('erro', {
        titulo: 'Pedido não encontrado',
        codigo: 404,
        mensagem: 'O pedido solicitado não foi localizado.',
      });
    }

    res.render('pedidos/detalhe', {
      titulo: `Detalhes do Pedido #${pedido.numero}`,
      paginaAtiva: 'pedidos',
      pedido,
    });
  } catch (erro) {
    next(erro);
  }
});

// Exclusão: findByIdAndDelete
router.get('/pedidos/del/:id', async (req, res, next) => {
  try {
    await Pedido.findByIdAndDelete(req.params.id);
    res.redirect('/pedidos');
  } catch (erro) {
    next(erro);
  }
});

export default router;
