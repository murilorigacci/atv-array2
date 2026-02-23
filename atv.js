// Exercícios sobre Spread, imutabilidade e funções

// 1️ Copiando um Array
function copiarArray(arr) {
  return [...arr];
}

// 2️ Adicionando um Item sem Alterar o Original
function adicionarItem(array, item) {
  return [...array, item];
}

// 3️ Combinando Dois Arrays
function combinarArrays(a, b) {
  return [...a, ...b];
}

// 4️ Cópia Segura - resposta será mostrada via console

// 5️ Atualizando Dados de um Objeto
function atualizarIdade(usuario, novaIdade) {
  return { ...usuario, idade: novaIdade };
}

// 6️ Adicionando Propriedade Dinâmica
function adicionarPropriedade(obj, chave, valor) {
  return { ...obj, [chave]: valor };
}

// 7️ Carrinho de Compras
function adicionarAoCarrinho(produtos, novoProduto) {
  return [...produtos, novoProduto];
}

// 8️ Mesclando Listas
// será criado abaixo como `menuCompleto`

// 9️ Spread em Funções
function somarTresNumeros(a, b, c) {
  return a + b + c;
}

// 10️ Erro Controlado - explicado via console

// 1️1 Atualização de Perfil
function atualizarPerfil(usuario, novosDados) {
  return { ...usuario, ...novosDados };
}

// 1️2️ Configurações do Sistema
function configurarSistema(padrao, usuario) {
  return { ...padrao, ...usuario };
}

// 1️3️ Jogo da Velha (Lógica)
function fazerJogada(tabuleiro, posicao, simbolo) {
  const novoTabuleiro = [...tabuleiro];
  novoTabuleiro[posicao] = simbolo;
  return novoTabuleiro;
}

// 1️4️ Reflexão sobre uso do Spread (React)
function respostaReactSobreSpread() {
  return (
    "O Spread facilita criar cópias superficiais imutáveis de arrays/objetos, " +
    "o que é essencial em React para evitar mutações diretas do state e garantir " +
    "re-renderizações previsíveis (comparações superficiais)."
  );
}

//Testes

// 1️ Teste copiarArray
const numeros = [1, 2, 3];
const numerosCopia = copiarArray(numeros);
console.log("1) copiarArray ->", numerosCopia);

// 2️ Teste adicionarItem
const frutas = ["🍎 Maçã", "🍌 Banana"];
const novasFrutas = adicionarItem(frutas, "🍇 Uva");
console.log("2) adicionarItem ->", novasFrutas);

// 3️ Teste combinarArrays
const c1 = [1, 2, 3];
const c2 = [4, 5, 6];
console.log("3) combinarArrays ->", combinarArrays(c1, c2));

// 4️ Cópia Segura - demonstração
const lista = [10, 20, 30];
const copia = [...lista];
copia.push(40);
console.log("4) lista original ->", lista);
console.log("4) copia ->", copia);
console.log(
  "4) Pergunta: O array lista foi alterado?",
  "Resposta: Não — porque `copia` é uma nova referência criada com spread."
);

// 5️ Atualizando idade
const usuarioEx = { nome: "Ana", idade: 25 };
const usuarioAtualizado = atualizarIdade(usuarioEx, 26);
console.log("5) atualizarIdade ->", usuarioAtualizado);

// 6️ Adicionando propriedade dinâmica
const base = { a: 1 };
console.log("6) adicionarPropriedade ->", adicionarPropriedade(base, "b", 2));

// 7️ Carrinho de compras
const carrinho = [{ nome: "Teclado", preco: 200 }];
const novoProduto = { nome: "Mouse", preco: 150 };
console.log("7) adicionarAoCarrinho ->", adicionarAoCarrinho(carrinho, novoProduto));

// 8️ Mesclando listas
const carnes = ["🥩"];
const massas = ["🍝"];
const sobremesas = ["🍰"];
const menuCompleto = [...carnes, ...massas, ...sobremesas];
console.log("8) menuCompleto ->", menuCompleto);

// 9️ Spread em funções
const nums = [10, 20, 30];
console.log("9) somarTresNumeros ->", somarTresNumeros(...nums));

// 10️ Erro Controlado
const numsMenos = [10, 20];
const resultadoIncompleto = somarTresNumeros(...numsMenos);
console.log(
  "10) passando menos de 3 valores ->",
  resultadoIncompleto,
  "(undefined produz NaN ao somar; aqui o resultado será NaN)"
);

// 11 Atualizar perfil
const u1 = { nome: "Carlos", idade: 30, cidade: "SP" };
const novos = { idade: 31, cidade: "RJ" };
console.log("11) atualizarPerfil ->", atualizarPerfil(u1, novos));

// 12 Configurar sistema
const padrao = { tema: "claro", linguagem: "pt" };
const preferencia = { linguagem: "en" };
console.log("12) configurarSistema ->", configurarSistema(padrao, preferencia));

// 13 Jogo da velha
const tab = ["", "", "", "", "", "", "", "", ""];
const novoTab = fazerJogada(tab, 4, "X");
console.log("13) fazerJogada ->", novoTab);

// 14 Resposta discursiva (mostrada no console)
console.log("14) Por que Spread em React? ->", respostaReactSobreSpread());
