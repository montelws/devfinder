
# DevFinder 🔎

Aplicação web desenvolvida com React e Tailwind CSS que permite pesquisar desenvolvedores do GitHub e visualizar informações de seus perfis e repositórios públicos.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- Tailwind CSS
- GitHub REST API

## Funcionalidades

- Pesquisa de usuários do GitHub.
- Exibição de foto, nome e biografia.
- Informações sobre seguidores e seguindo.
- Quantidade de repositórios públicos.
- Listagem dos repositórios recentes.
- Exibição de informações adicionais do perfil.
- Estado de carregamento (Loading).
- Tratamento de erros (Error).
- Mensagem para usuários não encontrados (404).
- Botão para limpar a pesquisa.

## API utilizada

GitHub REST API:

https://api.github.com/users/

## Conceitos React aplicados

- useState para gerenciamento dos estados.
- useEffect para carregamento inicial dos dados.
- async/await para requisições assíncronas.
- try/catch para tratamento de erros.
- Componentização para organização da aplicação.
- Props para comunicação entre componentes.

## Reflexão da atividade

### 1. Por que o useEffect é o local ideal para chamadas de API?

O useEffect permite executar efeitos colaterais em componentes React, como chamadas para APIs externas. Ele é útil para carregar informações automaticamente quando o componente é montado, evitando que a requisição seja executada a cada renderização. Também permite controlar quando uma requisição deve acontecer por meio de suas dependências.

Neste projeto, utilizamos o useEffect para carregar inicialmente o perfil de um desenvolvedor. Já as pesquisas realizadas pelo usuário são executadas diretamente no evento de envio do formulário.

### 2. Como o try/catch e o response.ok nos ajudam a lidar com erros de rede e erros HTTP?

O try/catch permite capturar erros que acontecem durante uma requisição, como problemas de conexão ou falhas na execução do código, evitando que a aplicação pare inesperadamente.

Já o response.ok verifica se a resposta HTTP foi bem-sucedida. Isso é importante porque o fetch não considera respostas como 404 e 500 erros automaticamente. Por isso, verificamos response.ok e lançamos um erro quando necessário.

Dessa forma, conseguimos apresentar mensagens adequadas ao usuário e manter a aplicação funcionando mesmo quando algo dá errado.

## Como executar o projeto

1. Clone o repositório.
2. Entre na pasta do projeto.
3. Instale as dependências:

npm install

4. Execute a aplicação:

npm run dev

## Desenvolvedor

Projeto desenvolvido como atividade prática de React, consumo de APIs e gerenciamento de estados.
