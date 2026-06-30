export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  ml: string;
  imagem: string;
  categoria: string;
}

export interface ItemCarrinho {
  produto: Produto;
  quantidade: number;
}
