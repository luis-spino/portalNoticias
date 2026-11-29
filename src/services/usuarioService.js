import { AutorModel } from '../models/autorModel.js';
import { LeitorModel } from '../models/leitorModel.js';
import { AppError } from '../utils/AppError.js';

export const UsuarioService = {
 
  async identificar(id) {
    const autor = await AutorModel.buscarPorId(id);
    if (autor) {
      return { _id: autor._id, nome: autor.nome, tipo: 'autor', papel: autor.papel };
    }

    const leitor = await LeitorModel.buscarPorId(id);
    if (leitor) {
      return { _id: leitor._id, nome: leitor.nome, tipo: 'leitor', papel: 'leitor' };
    }

    throw new AppError('Usuário não encontrado', 401);
  }
};