# Frontend Angular - Gerenciamento de Discos

Este é um frontend Angular para gerenciamento de discos (CRUD completo).

## Pré-requisitos

- Node.js 18+ e npm instalados
- Backend Spring Boot rodando em `http://localhost:8080`

## Instalação

As dependências já foram instaladas. Caso precise reinstalar:

```bash
npm install
```

## Executar a aplicação

```bash
npm start
```

ou

```bash
ng serve
```

A aplicação estará disponível em `http://localhost:4200`

## Estrutura do Projeto

```
src/app/
├── models/
│   └── disco.model.ts          # Interface do modelo Disco
├── services/
│   └── disco.service.ts        # Serviço para comunicação com a API
├── components/
│   ├── disco-list/             # Componente de listagem
│   │   ├── disco-list.ts
│   │   ├── disco-list.html
│   │   └── disco-list.css
│   └── disco-form/             # Componente de formulário
│       ├── disco-form.ts
│       ├── disco-form.html
│       └── disco-form.css
├── app.routes.ts               # Configuração de rotas
└── app.config.ts               # Configuração da aplicação
```

## Funcionalidades

- ✅ Listar todos os discos
- ✅ Criar novo disco
- ✅ Editar disco existente
- ✅ Excluir disco
- ✅ Validação de formulários
- ✅ Tratamento de erros
- ✅ Interface responsiva

## API Backend

O frontend espera que o backend esteja rodando em `http://localhost:8080/disco` com os seguintes endpoints:

- `GET /disco` - Listar todos os discos
- `GET /disco/{id}` - Consultar disco por ID
- `POST /disco` - Criar novo disco
- `PUT /disco/{id}` - Atualizar disco
- `DELETE /disco/{id}` - Excluir disco

## Modelo de Dados

```typescript
interface Disco {
  codigo?: number;
  nome: string;
  artista: string;
  dataLancamento: string;
  cover: boolean;
  numFaixas: number;
  numSerie: number;
}
```

## Build para Produção

```bash
npm run build
```

Os arquivos de produção serão gerados no diretório `dist/`.
