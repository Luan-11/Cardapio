# Cardápio Digital (Full-Stack)

Aplicação full-stack de um cardápio digital com cadastro e listagem de itens em tempo real. O projeto está organizado em formato **monorepo**, reunindo uma API REST em **Spring Boot** e uma interface web em **React + TypeScript**.

## Preview

### Tela Principal
![Preview do Cardápio](./docs/preview.png)

### Modal de Cadastro
![Modal de Cadastro](./docs/modal.png)

## Tecnologias Utilizadas

### Backend (`/backend`)
- **Java 17**
- **Spring Boot** (Spring Web, Spring Data JPA)
- **PostgreSQL**
- **Flyway** (migrations do banco de dados)
- **Lombok**
- **Maven**

### Frontend (`/frontend`)
- **React**
- **TypeScript**
- **Vite**
- **TanStack Query (React Query v5)** (gerenciamento de estado assíncrono e cache)
- **Axios** (requisições HTTP)

---

## Estrutura do Projeto

```text
Cardapio/
├── backend/     # API REST em Java + Spring Boot
└── frontend/    # Interface web em React + TypeScript
```

---

## Como Executar o Projeto

### Pré-requisitos
- **Java 17+** e **Maven** (ou use o wrapper `mvnw` incluído no projeto)
- **Node.js 18+** e **npm**
- **PostgreSQL** rodando localmente

---

### 1. Configurando e rodando o Backend

1. Crie um banco de dados no PostgreSQL chamado `food`.
2. Acesse a pasta `backend/` e confira as credenciais do banco em `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/food
   spring.datasource.username=postgres
   spring.datasource.password=sua_senha
   ```
3. Inicie a aplicação pelo terminal:
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```
   *(No Windows, use `.\mvnw.cmd spring-boot:run` ou execute a classe `CardapioApplication.java` pela sua IDE).*

As tabelas serão criadas automaticamente pelo **Flyway**. A API ficará disponível em `http://localhost:8080`.

---

### 2. Configurando e rodando o Frontend

1. Em outro terminal, acesse a pasta `frontend/` e instale as dependências:
   ```bash
   cd frontend
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse `http://localhost:5173` no navegador.

---

## Endpoints da API

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/food` | Lista todos os itens cadastrados no cardápio |
| `POST` | `/food` | Cadastra um novo item (`title`, `image`, `price`) |

---

## Autor

Desenvolvido por **Luan Filipe Oliveira de Carvalho** — [GitHub](https://github.com/Luan-11)