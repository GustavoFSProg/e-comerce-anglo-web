import Produto from './Produto'
import produtos from '../../../data/hooks/useProdutos'

export default class FiltrarProdutos {
    executar(pesquisa: string, produtos: Produto[]): Produto[] {
        const palavras = pesquisa.toLowerCase().split(' ')
        return produtos.filter((produto) => {
            const texto = `
                ${produto.nome}
                ${produto.descricao}
                ${Object.values(produto.especificacoes).join(' ')}
                ${produto.marca}
            `.toLowerCase()
            return palavras.every((palavra) => texto.includes(palavra))
        })
    }
}
