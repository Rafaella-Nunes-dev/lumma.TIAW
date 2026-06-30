import type { Produto } from "../types";
import catalogoJson from "./produtos.json";

// Consome o arquivo produtos.json (Etapa 4 do projeto) e tipa o resultado.
const produtos: Produto[] = catalogoJson.produtos;

export default produtos;

export const categorias = Array.from(
  new Set(produtos.map((p) => p.categoria))
).sort();
