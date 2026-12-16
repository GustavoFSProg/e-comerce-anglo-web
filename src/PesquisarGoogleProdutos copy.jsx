// import { useMemo, useState } from "react";
// import { products } from "./db.json";

// const PRODUTOS = [
//   { id: 1, nome: "Tênis Corrida", preco: 349.9 },
//   { id: 2, nome: "Camiseta Algodão", preco: 79.9 },
//   { id: 3, nome: "Mochila Notebook", preco: 199.0 },
// ];

// export function BuscaProdutos() {
//   const [termo, setTermo] = useState("");

//   const produtosFiltrados = useMemo(() => {
//     const busca = termo.trim().toLowerCase();
//     if (!busca) return PRODUTOS;

//     return PRODUTOS.filter((produto) =>
//       produto.nome.toLowerCase().includes(busca),
//     );
//   }, [termo]);

//   return (
//     <div>
//       <input
//         type="search"
//         value={termo}
//         onChange={(e) => setTermo(e.target.value)}
//         placeholder="Buscar produto por nome..."
//       />

//       {produtosFiltrados.length === 0 ? (
//         <p>Nenhum produto encontrado.</p>
//       ) : (
//         <ul>
//           {produtosFiltrados.map((produto) => (
//             <li key={produto.id}>
//               {produto.nome} — R$ {produto.preco.toFixed(2)}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }
