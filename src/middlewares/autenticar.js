import { UsuarioService } from '../services/usuarioService.js';
import { AppError } from '../utils/AppError.js';

export async function autenticar(req, res, next) {
  const id = req.headers['x-usuario-id'];
  if (!id) throw new AppError('Informe o header x-usuario-id', 401);

  req.usuario = await UsuarioService.identificar(id);
  next();
}