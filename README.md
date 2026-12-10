# Ferramentas de Programação 2 (FPR2)

Repositório com aulas, exercícios práticos e avaliações da disciplina de **Ferramentas de Programação 2 (FPR2)**, cobrindo fundamentos de **HTML/CSS**, desenvolvimento frontend com **Angular**, consumo de APIs REST, autenticação **JWT** e integração com backends **Java Spring Boot**.

![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Java](https://img.shields.io/badge/Java-Spring_Boot-6DB33F?logo=springboot&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-CSS3-E34F26?logo=html5&logoColor=white)

---

## Estrutura do Repositório

### HTML, CSS e Fundamentos Web
- `html-css/` — Introdução a HTML e CSS.
- `css-flexbox/` — Layouts responsivos com CSS Flexbox (`aside`, `nav`).
- `p1/` — Prova Prática 1 (`main.html`, `css/`).

### Angular (Componentes, Rotas, Formulários e HTTP)
- `aula-01-angular/` — Primeiro projeto em Angular.
- `componentes/` — Criação e composição de componentes Angular.
- `forms/` & `formulario/` — Trabalhando com formulários em Angular.
- `rotas/` — Navegação e configuração de rotas.
- `api-http-client/` — Consumo de APIs com `HttpClient`.
- `unsubscribe/` — Gerenciamento e cancelamento de inscrições (`unsubscribe`) com RxJS e variáveis de ambiente.
- `exercicio-vendas/` & `exercicio-vendas-auth/` — Exercício de listagem/tabelas de vendas e versão com autenticação.
- `ui/` — Projeto Angular CLI 21.2 com estilização via PostCSS/Tailwind.
- `p2/` & `prova2/` — Estudo e entrega da Prova 2 em Angular.
- `interceptor/` — Uso de HTTP Interceptors no Angular.
- `crud/` — Operações CRUD integrando frontend Angular com backend.

### Autenticação JWT & Backend Spring Boot
- `demo/` — Projeto backend Java/Maven (Spring Boot) para integração CRUD e testes com interceptor.
- `exercicio-jwt-frontback/` — Integração full-stack Angular (`guard-frontend/`) + Spring Boot (`auth-backend/`) com modelagem de banco (`banco.mwb`) e proteção de rotas com JWT e Guards.
- `auth-prova3/` — Projeto backend Java/Maven (Spring Boot) referente à entrega da Prova 3 (`auth-prova3.zip` também presente na raiz).

---

## Tecnologias Utilizadas

- **Frontend:** HTML5, CSS3 (Flexbox), Angular (v21+), TypeScript, RxJS, Angular Router, HttpClient, Interceptors e Route Guards.
- **Backend:** Java, Spring Boot, Maven (`pom.xml` / `mvnw`), autenticação JWT e MySQL Workbench (`banco.mwb`).

---

## Como Executar

1. **Projetos Angular** (entre na pasta desejada, por exemplo `api-http-client/`, `crud/` ou `ui/`):
   ```bash
   npm install
   ng serve
   ```
   Acesse `http://localhost:4200/`.

2. **Projetos Spring Boot** (entre na pasta desejada, por exemplo `demo/`, `auth-prova3/` ou `exercicio-jwt-frontback/auth-backend/`):
   ```bash
   ./mvnw spring-boot:run
   ```
