import { ObjectId } from 'mongodb';
import { getDb } from '../config/db.js';

const colecao = () => getDb().collection('leitores');

export const LeitorModel = {
  async inserir(leitor) {
    const resultado = await colecao().insertOne(leitor);
    return { _id: resultado.insertedId, ...leitor };
  },

  buscarTodas() {
    return colecao().find().toArray();
  },

  buscarPorId(id) {
    return colecao().findOne({ _id: new ObjectId(id) });
  },

  atualizar(id, dados) {
    return colecao().findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: dados },
      { returnDocument: 'after' }
    );
  },

  async remover(id) {
    const resultado = await colecao().deleteOne({ _id: new ObjectId(id) });
    return resultado.deletedCount > 0;
  },

  buscarPorEmail(email) {
    return colecao().findOne({ email });
  }
};