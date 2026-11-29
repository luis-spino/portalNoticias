import { ObjectId } from 'mongodb';
import { getDb } from '../config/db.js';

const colecao = () => getDb().collection('comentarios');

export const ComentarioModel = {
  async inserir(comentario) {
    const doc = {
      ...comentario,
      postId: new ObjectId(comentario.postId),
      usuarioId: new ObjectId(comentario.usuarioId)
    };
    const resultado = await colecao().insertOne(doc);
    return { _id: resultado.insertedId, ...doc };
  },
  
  buscarTodas(filtro = {}) {
    const consulta = { ...filtro };
    if (consulta.postId) consulta.postId = new ObjectId(consulta.postId);
    return colecao().find(consulta).sort({ criadoEm: 1 }).toArray();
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
  }
};