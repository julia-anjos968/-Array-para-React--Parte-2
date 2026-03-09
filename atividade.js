// Exercício 01
const categorias = ["Eletrônicos", "Roupas", "Livros"];

const categoriasJSX = categorias.map(categoria => `<li>${categoria}</li>`);

console.log(categoriasJSX);

// Exercício 02
const usuarios = [
  { id: 101, nome: "Aline" },
  { id: 102, nome: "Bruno" }
];

const componentesUsuarios = usuarios.map(
  usuario => `<UserCard key="${usuario.id}" nome="${usuario.nome}" />`
);

console.log(componentesUsuarios);

// Exercício 03
const comentarios = [
  { id: 1, texto: "Ótimo post!" },
  { id: 2, texto: "Não gostei." },
  { id: 3, texto: "Me ajudou muito, valeu!" }
];

const idExcluido = 2;

const novoEstadoComentarios = comentarios.filter(
  comentario => comentario.id !== idExcluido
);

console.log(novoEstadoComentarios);

// Exercício 04
const notificacoes = [
  { id: 1, mensagem: "Bem-vindo!", lida: false },
  { id: 2, mensagem: "Você tem 1 nova mensagem", lida: false },
  { id: 3, mensagem: "Atualização de sistema", lida: true }
];

const idLida = 2;

const novoEstadoNotificacoes = notificacoes.map(notificacao =>
  notificacao.id === idLida
    ? { ...notificacao, lida: true }
    : notificacao
);

console.log(novoEstadoNotificacoes);

// Exercício 05
const estadoCarrinho = [
  { id: "p1", nome: "Cadeira Gamer", quantidade: 1 },
  { id: "p2", nome: "Monitor", quantidade: 2 },
  { id: "p3", nome: "Cabo HDMI", quantidade: 3 }
];

const totalDeItensNoCarrinho = estadoCarrinho.reduce(
  (total, produto) => total + produto.quantidade,
  0
);

console.log(totalDeItensNoCarrinho);