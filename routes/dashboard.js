// Integrantes do Grupo [Polo SLS]:
// - Anderson Valadares Pinto (20251PL.TSIAD0018)
// - Antonio Carlos Davila (20251PL.TSIAD0039)
// - Leticia Heller Chioato (20251PL.TSIAD0079)
// - Thainá Farias da Silva (20251PL.TSIAD0074)

import express from 'express';

import Cliente from '../models/Cliente.js';
import Livro from '../models/Livro.js';
import Pedido from '../models/Pedido.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const totalLivros = await Livro.countDocuments();
    const totalClientes = await Cliente.countDocuments();
    const totalPedidos = await Pedido.countDocuments();

    // Faturamento total (desconsiderando pedidos cancelados)
    const pedidosAtivos = await Pedido.find({ status: { $ne: 'Cancelado' } }).lean();
    const faturamentoTotal = pedidosAtivos.reduce(
      (acc, p) => acc + (Number(p.total) || 0),
      0
    );

    // Últimos 5 pedidos para exibição na tabela do dashboard
    const ultimosPedidos = await Pedido.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    res.render('dashboard/index', {
      titulo: 'Dashboard Administrativo',
      paginaAtiva: 'dashboard',
      metricas: {
        totalLivros,
        totalClientes,
        totalPedidos,
        faturamentoTotal,
      },
      ultimosPedidos,
    });
  } catch (erro) {
    next(erro);
  }
});

export default router;
