# Portal Acadêmico - CP2 Mobile Development e IoT

Aplicativo mobile desenvolvido em React Native com Expo e TypeScript.

O projeto simula um portal acadêmico com consulta de alunos, visualização de publicações, cadastro de comunicados e teste de conexão com API.

## Integrantes

- Werbeth Kauan Aires Nunes – RM559067
- Thamiris Almeida Soares da Silva – RM559155

## Tecnologias utilizadas

- React Native
- Expo
- TypeScript
- Axios
- Fetch API
- React Navigation
- AsyncStorage
- TanStack Query

## API utilizada

```txt
https://jsonplaceholder.typicode.com
```

## Estrutura do projeto

```txt
src/
  components/
  hooks/
  navigation/
  screens/
  services/
  types/
```

## Pastas principais

### components

Componentes reutilizáveis usados nas telas do aplicativo.

```txt
Loading.tsx
ErrorMessage.tsx
EmptyState.tsx
UserCard.tsx
PostCard.tsx
```

- `Loading.tsx`: exibe o carregamento das requisições.
- `ErrorMessage.tsx`: mostra mensagens de erro e botão de tentar novamente.
- `EmptyState.tsx`: aparece quando não há dados para exibir.
- `UserCard.tsx`: card utilizado para exibir informações de um aluno.
- `PostCard.tsx`: card utilizado para exibir informações de uma publicação.

### hooks

Hooks responsáveis por centralizar a lógica de busca dos dados.

```txt
useUsers.ts
usePosts.ts
```

- `useUsers.ts`: carrega a lista de alunos e trabalha com cache local.
- `usePosts.ts`: carrega a lista de publicações e trabalha com cache local.

### navigation

Arquivos responsáveis pela navegação do aplicativo.

```txt
AppNavigator.tsx
types.ts
```

- `AppNavigator.tsx`: configura as telas e rotas do app.
- `types.ts`: define os parâmetros usados na navegação.

### screens

Telas principais do aplicativo.

```txt
HomeScreen.tsx
UsersFetchScreen.tsx
UsersScreen.tsx
UserDetailsScreen.tsx
UserPostsScreen.tsx
PostsScreen.tsx
CreatePostScreen.tsx
ErrorTestScreen.tsx
```

- `HomeScreen.tsx`: tela inicial do Portal Acadêmico.
- `UsersFetchScreen.tsx`: lista alunos usando Fetch API.
- `UsersScreen.tsx`: lista alunos usando Axios, hook e service layer.
- `UserDetailsScreen.tsx`: exibe os detalhes de um aluno.
- `UserPostsScreen.tsx`: exibe publicações de um aluno específico.
- `PostsScreen.tsx`: exibe as publicações do portal.
- `CreatePostScreen.tsx`: permite cadastrar um novo comunicado.
- `ErrorTestScreen.tsx`: testa o tratamento de erro de uma rota inexistente.

### services

Arquivos responsáveis pela comunicação com a API.

```txt
api.ts
userService.ts
postService.ts
```

- `api.ts`: configuração base do Axios e interceptors.
- `userService.ts`: funções relacionadas aos usuários.
- `postService.ts`: funções relacionadas às publicações.

### types

Tipagens usadas no projeto.

```txt
user.ts
post.ts
```

- `user.ts`: tipos relacionados aos alunos.
- `post.ts`: tipos relacionados às publicações.

## Tela inicial

A tela inicial apresenta o menu principal do Portal Acadêmico.

Opções disponíveis:

- Alunos
- Publicações
- Novo comunicado
- Teste de conexão
- Alunos Fetch

## Funcionalidades

- Listagem de alunos
- Consulta de detalhes do aluno
- Visualização de publicações
- Publicações por aluno
- Cadastro de novo comunicado
- Teste de conexão com tratamento de erro
- Loading nas requisições
- Tratamento de erro
- Estado vazio
- Cache local para alunos e publicações

## Como executar

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npx expo start
```
