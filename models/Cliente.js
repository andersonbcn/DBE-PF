// Integrantes do Grupo [Polo SLS]:
// - Anderson Valadares Pinto (20251PL.TSIAD0018)
// - Antonio Carlos Davila (20251PL.TSIAD0039)
// - Leticia Heller Chioato (20251PL.TSIAD0079)
// - Thainá Farias da Silva (20251PL.TSIAD0074)

import mongoose from 'mongoose';

const clienteSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: [true, 'Informe o nome do cliente.'],
      trim: true,
      maxlength: [150, 'O nome pode ter no máximo 150 caracteres.'],
    },
    cpf: {
      type: String,
      required: [true, 'Informe o CPF.'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Informe o e-mail.'],
      trim: true,
      lowercase: true,
    },
    telefone: {
      type: String,
      trim: true,
      default: '',
    },
    cep: {
      type: String,
      trim: true,
      default: '',
    },
    rua: {
      type: String,
      trim: true,
      default: '',
    },
    numero: {
      type: String,
      trim: true,
      default: '',
    },
    complemento: {
      type: String,
      trim: true,
      default: '',
    },
    bairro: {
      type: String,
      trim: true,
      default: '',
    },
    cidade: {
      type: String,
      trim: true,
      default: '',
    },
    estado: {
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

const Cliente = mongoose.model('Cliente', clienteSchema);

export default Cliente;
