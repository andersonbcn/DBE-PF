// Integrantes do Grupo [Polo SLS]:
// - Anderson Valadares Pinto (20251PL.TSIAD0018)
// - Antonio Carlos Davila (20251PL.TSIAD0039)
// - Leticia Heller Chioato (20251PL.TSIAD0079)
// - Thainá Farias da Silva (20251PL.TSIAD0074)

import mongoose from 'mongoose';

export const STATUS_PEDIDO = ['Pendente', 'Enviado', 'Entregue', 'Cancelado'];

const itemPedidoSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true },
    preco: { type: Number, required: true, min: 0 },
    quantidade: { type: Number, required: true, min: 1, default: 1 },
  },
  { _id: false }
);

const pedidoSchema = new mongoose.Schema(
  {
    numero: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    data: {
      type: Date,
      default: Date.now,
    },
    clienteNome: {
      type: String,
      required: [true, 'Informe o nome do cliente.'],
      trim: true,
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: STATUS_PEDIDO,
        message: 'Status inválido.',
      },
      default: 'Pendente',
    },
    itens: [itemPedidoSchema],
    total: {
      type: Number,
      required: [true, 'Informe o valor total do pedido.'],
      min: [0, 'O total não pode ser negativo.'],
    },
    observacoes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Pedido = mongoose.model('Pedido', pedidoSchema);

export default Pedido;
