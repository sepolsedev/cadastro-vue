# Cadastro Vue

Sistema de cadastro de usuários feito com **Vue 3**, **Vue Router** e **Bootstrap 5**. Permite cadastrar, listar, buscar, editar e excluir pessoas (CRUD completo), com os dados salvos no `localStorage` do navegador.

## Telas

| Cadastro (com validação) | Lista de usuários |
|---|---|
| ![Tela de cadastro](docs/cadastro.png) | ![Lista de usuários](docs/lista.png) |

| Confirmação de exclusão |
|---|
| ![Confirmação de exclusão](docs/excluir.png) |

## Funcionalidades

- **Cadastro** com nome, e-mail e telefone
- **Validação** de cada campo, com mensagem embaixo do campo errado
- **Máscara de telefone** automática: `(11) 91234-5678`
- Bloqueio de **e-mail e telefone repetidos**
- **Lista** em ordem alfabética, com avatar das iniciais
- **Busca** por nome, e-mail ou telefone (com ou sem máscara)
- **Edição** reaproveitando a tela de cadastro, já preenchida
- **Exclusão** com janela de confirmação
- Mensagens de sucesso ao cadastrar, editar e excluir
- Layout responsivo (computador e celular)

## Tecnologias

- [Vue 3](https://vuejs.org/) com `<script setup>`
- [Vue Router](https://router.vuejs.org/) para as páginas
- [Bootstrap 5](https://getbootstrap.com/) para o visual
- [Vite](https://vite.dev/) para rodar e gerar o projeto
- `localStorage` para guardar os dados

## Como executar

Pré-requisito: [Node.js](https://nodejs.org/) 20 ou mais recente.

```bash
git clone https://github.com/sepolsedev/cadastro-vue.git
cd cadastro-vue
npm install
npm run dev
```

Abra **http://localhost:5173** no navegador.

Para gerar e testar a versão final:

```bash
npm run build
npm run preview
```

## Rotas

| Endereço | Tela |
|---|---|
| `/` | Cadastro de usuário |
| `/usuarios` | Lista de usuários |
| `/editar/:id` | Cadastro em modo edição, já preenchido |

## Estrutura

```
src/
├── main.js                     cria a aplicação e carrega Router e Bootstrap
├── App.vue                     menu, área das páginas e rodapé
├── router/
│   └── index.js                rotas do sistema
└── views/
    ├── CadastroView.vue        cadastro e edição
    └── ListaUsuariosView.vue   lista, busca e exclusão
```

## Dados

Os usuários ficam na chave `usuarios` do `localStorage`. Para ver, abra o site, aperte **F12** → **Application** → **Local Storage**. Não há servidor nem banco de dados: cada navegador tem a sua própria lista.

---

Projeto acadêmico · **Ednaldo da Silva Lopes** · 2026
