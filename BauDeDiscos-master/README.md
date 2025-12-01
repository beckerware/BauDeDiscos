# 📀 Baú de Discos

Este é um projeto desenvolvido para a disciplina de **Programação Web (PWEB) - 2025/2**.
A aplicação consiste em um **CRUD** (Create, Read, Update, Delete) para gerenciar uma loja fictícia de discos chamada **Baú de Discos**.

O objetivo é praticar o desenvolvimento full stack utilizando **Java com Spring Boot** no backend e **Angular** no frontend, aplicando conceitos de arquitetura web, integração entre cliente/servidor e persistência de dados.

---

## 🚀 Tecnologias Utilizadas

* **Backend:**

  * Java
  * Spring Boot
  * Maven

* **Frontend:**

  * Angular
  * TypeScript
  * HTML / CSS

---

## 📂 Estrutura do Projeto

* `disco/` → Contém a API REST construída em Spring Boot.
* `disco-frontend/` → Contém a aplicação Angular responsável pela interface do usuário.

---

## ⚙️ Como Rodar o Projeto

### 1. Clone o repositório:

```bash
git clone https://github.com/beckerware/BauDeDiscos
cd BauDeDiscos
```

### 2. Suba o backend (Spring Boot):

Dentro da pasta do backend, execute:

```bash
mvn spring-boot:run
```

A API ficará disponível (por padrão) em:
👉 `http://localhost:8080`

### 3. Suba o frontend (Angular):

Dentro da pasta do frontend, execute:

```bash
ng serve
```

A interface ficará acessível em:
👉 `http://localhost:4200`

---

## 🎸 Funcionalidades

* Cadastrar discos
* Listar discos cadastrados
* Editar informações de um disco
* Excluir discos
