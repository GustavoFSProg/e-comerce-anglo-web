import { products } from "./db.json";

export default class FiltrarProdutos {
  executar(pesquisa, products) {
    const palavras = pesquisa.toLowerCase().split(" ");
    return products.filter((produto) => {
      const texto = `
                ${produto.name}
                ${produto.price}
                ${Object.values(produto.name).join(" ")}
            `.toLowerCase();
      return palavras.every((palavra) => texto.includes(palavra));
    });
  }
}
