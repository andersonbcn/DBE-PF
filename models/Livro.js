// Integrantes do Grupo [Polo SLS]:
// - Anderson Valadares Pinto (20251PL.TSIAD0018)
// - Antonio Carlos Davila (20251PL.TSIAD0039)
// - Leticia Heller Chioato (20251PL.TSIAD0079)
// - Thainá Farias da Silva (20251PL.TSIAD0074)

import mongoose from 'mongoose';

export const CATEGORIAS = [
  'ficcao',
  'nao-ficcao',
  'romance',
  'tecnologia',
  'academico',
  'infantil',
];

const livroSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'Informe o título do livro.'],
      trim: true,
      maxlength: [180, 'O título pode ter no máximo 180 caracteres.'],
    },
    autor: {
      type: String,
      required: [true, 'Informe o autor do livro.'],
      trim: true,
      maxlength: [120, 'O autor pode ter no máximo 120 caracteres.'],
    },
    isbn: {
      type: String,
      required: [true, 'Informe o código ISBN.'],
      trim: true,
    },
    categoria: {
      type: String,
      required: [true, 'Escolha uma categoria.'],
      trim: true,
      enum: {
        values: CATEGORIAS,
        message: 'Categoria inválida.',
      },
    },
    preco: {
      type: Number,
      required: [true, 'Informe o preço.'],
      min: [0, 'O preço não pode ser negativo.'],
    },
    estoque: {
      type: Number,
      required: [true, 'Informe a quantidade em estoque.'],
      min: [0, 'O estoque não pode ser negativo.'],
      default: 0,
    },
    descricao: {
      type: String,
      trim: true,
      default: '',
    },
    imagem: {
      type: String,
      trim: true,
      default: '/imagens/livro-placeholder.png',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Livro = mongoose.model('Livro', livroSchema);

export default Livro;
