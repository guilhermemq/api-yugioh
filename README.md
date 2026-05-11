# 🃏 Yu-Gi-Oh! REST API

Bem-vindo à **Yu-Gi-Oh! API**, uma aplicação robusta e modular desenvolvida com Node.js e Express.

---

## 🏗️ Como o Projeto foi Construído (Arquitetura)

O projeto segue uma estrutura **Modular**, inspirada em camadas para facilitar a manutenção e escalabilidade:

1.  **`server.mjs` (Entry Point)**: O coração da aplicação. Configura o Express, os middlewares de log (Morgan), a documentação (Swagger) e inicializa o servidor.
2.  **`src/services/data.service.js` (Camada de Dados)**: Responsável por toda a interação direta com o arquivo `data.json`. Ela cuida da leitura, normalização das chaves e escrita (persistência).
3.  **`src/controllers/cards.controller.js` (Lógica de Negócio)**: Recebe as requisições das rotas, processa os dados e decide o que enviar de volta ao usuário, utilizando o serviço de dados.
4.  **`src/routes/cards.routes.js` (Roteamento)**: Define os caminhos (endpoints) e métodos HTTP, incluindo uma camada de validação para garantir que apenas categorias válidas (monstros, magias, armadilhas) sejam acessadas.

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js v18 ou superior instalado.

### Passo 1: Instalação
No terminal, instale as dependências necessárias:
```bash
npm install
```

### Passo 2: Iniciar o Servidor
Execute o comando:
```bash
node server.mjs
```
O servidor estará rodando em `http://localhost:3000`.

---

## 🛠️ Guia das Rotas (API Endpoints)

Todas as rotas seguem o padrão `/api/:category`, onde `:category` pode ser `monstros`, `magias` ou `armadilhas`.

### 1. Listar Cartas (`GET`)
- **Rota**: `GET /api/monstros`
- **O que faz**: Lê o arquivo JSON e retorna todas as cartas daquela categoria.
- **Resposta**: Um array JSON com os objetos das cartas.

### 2. Buscar por ID (`GET`)
- **Rota**: `GET /api/monstros/1`
- **O que faz**: Busca uma carta específica que possua o ID informado.
- **Resposta**: O objeto da carta ou erro 404 caso não exista.

### 3. Adicionar Nova Carta (`POST`)
- **Rota**: `POST /api/magias`
- **Corpo (JSON)**:
  ```json
  {
    "nome": "Pote da Ganância",
    "efeito": "Compre 2 cartas."
  }
  ```
- **O que faz**: Gera um novo ID automaticamente, adiciona a carta à lista e **salva no arquivo data.json**.

### 4. Remover Carta (`DELETE`)
- **Rota**: `DELETE /api/monstros/1`
- **O que faz**: Remove a carta com o ID especificado e atualiza o arquivo `data.json`.

---

## 📋 Especificação de Campos (POST)

Ao adicionar uma nova carta, o corpo da requisição deve seguir os esquemas abaixo:

### 🥊 Monstros (`/api/monstros`)
| Campo | Tipo | Descrição | Exemplo |
| :--- | :--- | :--- | :--- |
| **nome** | String | Nome oficial da carta (Obrigatório) | "Mago Negro" |
| **ataque** | Number | Pontos de ATK | 2500 |
| **defesa** | Number | Pontos de DEF | 2100 |
| **tipo** | String | Raça/Classe do monstro | "Mago" |
| **elemento** | String | Atributo elemental | "Trevas" |
| **nivel** | Number | Quantidade de estrelas | 7 |
| **efeito** | String | Descrição da habilidade (se houver) | "" |

### 🪄 Magias (`/api/magias`)
| Campo | Tipo | Descrição | Exemplo |
| :--- | :--- | :--- | :--- |
| **nome** | String | Nome oficial da carta (Obrigatório) | "Raigeki" |
| **tipo** | String | Categoria (Normal, Contínua, Equipe...) | "Normal" |
| **elemento** | String | Sempre definido como "Magia" | "Magia" |
| **efeito** | String | Descrição da habilidade | "Destrua todos os monstros..." |

### 🛡️ Armadilhas (`/api/armadilhas`)
| Campo | Tipo | Descrição | Exemplo |
| :--- | :--- | :--- | :--- |
| **nome** | String | Nome oficial da carta (Obrigatório) | "Força do Espelho" |
| **tipo** | String | Categoria (Normal, Resposta, Contínua) | "Resposta" |
| **elemento** | String | Sempre definido como "Armadilha" | "Armadilha" |
| **efeito** | String | Descrição da habilidade | "Quando um monstro declarar ataque..." |

---

## 📖 Documentação Visual (Swagger)

Para uma experiência interativa, acesse:
👉 **[http://localhost:3000/docs](http://localhost:3000/docs)**

Lá você pode testar cada método HTTP diretamente pelo navegador sem precisar de ferramentas externas como Postman.

---

## 🧪 Explicação dos Casos de Teste (`test.mjs`)

O arquivo `test.mjs` realiza um ciclo completo de vida de uma informação na API:

1.  **Teste de Listagem**: Verifica se a API consegue ler o `data.json` inicial e retornar os monstros existentes.
2.  **Teste de Criação (POST)**: Tenta inserir o lendário "Exodia, o Proibido". Este teste valida se o sistema de auto-ID e a persistência no arquivo estão funcionando.
3.  **Teste de Exclusão (DELETE)**: Remove o Exodia recém-criado. Isso garante que a funcionalidade de remoção limpa os dados corretamente tanto na memória quanto no disco.
4.  **Log de Auditoria**: Durante os testes, você verá no terminal do servidor linhas como `POST /api/monstros 201`. Isso prova que o middleware de log está capturando cada detalhe da operação.


