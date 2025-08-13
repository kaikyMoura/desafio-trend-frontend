<div align="center">

# Desafio Trend Midia Frontend - 👥 Clients Management Dashboard

**Clients Management Dashboard** É um frontend moderno e responsivo para gerenciar clientes com interface intuitiva, filtros avançados, validação em tempo real e gerenciamento de estado robusto. Esta aplicação demonstra princípios de desenvolvimento React moderno, arquitetura de componentes reutilizáveis e integração com APIs RESTful.

</div>

<div align="center">
  
![GitHub top language](https://img.shields.io/github/languages/top/kaikyMoura/desafio-trend-frontend)
![Repository size](https://img.shields.io/github/repo-size/kaikyMoura/desafio-trend-frontend)
![Github last commit](https://img.shields.io/github/last-commit/kaikyMoura/desafio-trend-frontend)
![License](https://img.shields.io/aur/license/LICENSE)
![Languages count](https://img.shields.io/github/languages/count/kaikyMoura/desafio-trend-frontend)

</div>

## 1. Sobre

Este projeto serve como uma **implementação do desafio da Trend Midia** para um Dashboard de Gerenciamento de Clientes, demonstrando práticas modernas de desenvolvimento React e princípios de arquitetura frontend escalável.

Construído com **Next.js 15**, **TypeScript**, **Material-UI (MUI)**, e **React Hook Form**, o Dashboard de Gerenciamento de Clientes fornece uma interface robusta para gerenciar clientes com filtragem inteligente, validação avançada e operações CRUD completas.

A aplicação inclui gerenciamento de estado eficiente, componentes reutilizáveis, validação de formulários robusta e integração com APIs RESTful. Esta arquitetura garante código manutenível, separação adequada de preocupações e experiência de usuário consistente.

---

## 2. Características

### 👤 Gerenciamento de Clientes
- **CRUD completo** para clientes (Criar, Visualizar, Editar, Deletar)
- **Filtragem inteligente e busca avançada** com múltiplos campos
- **Paginação** com tamanho de página personalizável
- **Ordenação** por múltiplos campos (nome, email, CNPJ, setor, cidade, estado)
- **Operações em lote** com seleção múltipla
- **Validação de CNPJ único** e formato válido

### 🎨 Interface & UX
- **Design responsivo** com Material-UI (MUI)
- **Tema consistente** e acessível
- **Componentes reutilizáveis** e modulares
- **Feedback visual** em tempo real
- **Animações suaves** e transições
- **Layout adaptativo** para diferentes dispositivos

### 🔍 Filtragem Avançada
- **Filtros específicos por campo** (nome, email, CNPJ, telefone, setor, CEP, endereço, cidade, estado)
- **Busca genérica** em múltiplos campos
- **Filtros combinados** com operadores lógicos
- **Persistência de filtros** na URL
- **Limpeza de filtros** com um clique
- **Chips visuais** para filtros ativos

### ✅ Validação & Formulários
- **Validação em tempo real** com React Hook Form
- **Esquemas Zod** para validação robusta
- **Máscaras de input** para CNPJ, telefone e CEP
- **Auto-completar de endereço** via API de CEP
- **Validação condicional** para campos opcionais
- **Feedback de erro** contextual e claro

### 🏗️ Arquitetura & Qualidade
- **Arquitetura de componentes** modular e reutilizável
- **Hooks personalizados** para lógica de negócio
- **Gerenciamento de estado** eficiente com React
- **Separação de responsabilidades** clara
- **TypeScript** para segurança de tipos
- **ESLint e Prettier** para qualidade de código

---

## 3. Tecnologias

### 🎯 Framework & Runtime
- **Next.js 15** - Framework React com renderização híbrida
- **React 19** - Biblioteca para interfaces de usuário
- **TypeScript** - JavaScript de tipo seguro

### 🎨 UI & Componentes
- **Material-UI (MUI)** - Biblioteca de componentes React
- **Emotion** - CSS-in-JS para estilização
- **Ícones Material Design** - Conjunto completo de ícones

### 📝 Formulários & Validação
- **React Hook Form** - Gerenciamento de formulários performático
- **Zod** - Validação de esquemas TypeScript-first
- **@hookform/resolvers** - Integração entre React Hook Form e Zod

### 🌐 HTTP & APIs
- **Axios** - Cliente HTTP para requisições
- **URLSearchParams** - Manipulação de parâmetros de URL

### 🛠️ Desenvolvimento & Qualidade
- **ESLint** - Linting de código e qualidade
- **Prettier** - Formatação de código
- **pnpm** - Gerenciador de pacotes rápido

---

## 4. Instalação

### Pré-requisitos
- **Node.js** 18+ (versão LTS recomendada)
- **pnpm** (gerenciador de pacotes recomendado)

### Início Rápido
```bash
# 1. Clone o repositório
git clone https://github.com/kaikyMoura/desafio-trend-frontend.git
cd desafio-trend-frontend

# 2. Instale as dependências
pnpm install

# 3. Configure as variáveis de ambiente
cp .env.example .env

# 4. Inicie o servidor de desenvolvimento
pnpm dev
```

### Alternativa: Configuração com npm/yarn
```bash
# Usando npm
npm install
npm run dev

# Usando yarn
yarn install
yarn dev
```

---

## 5. Configuração do Ambiente

### Variáveis de Ambiente Necessárias
```env
# API Backend
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Ambiente
NODE_ENV=development
```

### Guia de Variáveis de Ambiente
- **NEXT_PUBLIC_API_URL**: URL da API backend (padrão: http://localhost:5000/api)
- **NODE_ENV**: Ambiente de desenvolvimento (development/production)

---

## 6. Funcionalidades da Aplicação

### Dashboard Principal
- **Tabela de clientes** com paginação e ordenação
- **Filtros avançados** com interface intuitiva
- **Operações em lote** (seleção múltipla)
- **Estatísticas** em tempo real

### Modal de Criação de Cliente
- **Formulário completo** com validação
- **Máscaras automáticas** para campos específicos
- **Auto-completar de endereço** via CEP
- **Validação em tempo real**

### Modal de Edição de Cliente
- **Preenchimento automático** com dados existentes
- **Campos editáveis** com toggle de edição
- **Validação robusta** antes do envio
- **Integração com API** para dados atualizados

### Sistema de Filtros
- **Filtros por campo específico** (exato)
- **Busca genérica** em múltiplos campos
- **Combinação de filtros** com operadores lógicos
- **Persistência na URL** para compartilhamento

---

## 7. Desenvolvimento

### Scripts Disponíveis
```bash
# Development
pnpm dev          # Inicie o servidor de desenvolvimento
pnpm build        # Construa a aplicação para produção
pnpm start        # Inicie o servidor de produção
pnpm lint         # Execute o ESLint
pnpm lint:fix     # Corrija problemas de linting automaticamente
```

### Estrutura do Projeto
```
src/
├── app/                  # App Router do Next.js 14
│   ├── globals.css      # Estilos globais
│   ├── layout.tsx       # Layout principal
│   └── page.tsx         # Página inicial
├── components/           # Componentes React
│   ├── common/          # Componentes comuns
│   └── features/        # Componentes específicos de funcionalidades
│       ├── ClientFilters/    # Sistema de filtros
│       ├── DataTable/        # Tabela de dados
│       ├── NewClientModal/   # Modal de criação
│       └── UpdateClientModal/ # Modal de edição
├── hooks/               # Hooks personalizados
│   ├── useClients.ts    # Hook para gerenciar clientes
│   └── useClientFilters.ts # Hook para filtros
├── lib/                 # Utilitários e configurações
│   ├── api.ts          # Configuração do Axios
│   ├── interfaces/     # Interfaces TypeScript
│   ├── services/       # Serviços de API
│   └── utils/          # Utilitários (máscaras, CEP)
└── schemas/            # Esquemas de validação Zod
```

---

## 8. Componentes Principais

### ClientFilters
Sistema completo de filtros com:
- **Campos de entrada** para cada tipo de filtro
- **Aplicação de filtros** com validação
- **Limpeza de filtros** com reset
- **Persistência de estado** na URL

### DataTable
Tabela de dados robusta com:
- **Paginação** configurável
- **Ordenação** por colunas
- **Seleção múltipla** com checkboxes
- **Ações em lote** (editar, deletar)
- **Responsividade** para mobile

### NewClientModal
Modal de criação com:
- **Formulário completo** com validação
- **Máscaras automáticas** (CNPJ, telefone, CEP)
- **Auto-completar de endereço** via API externa
- **Validação em tempo real** com feedback

### UpdateClientModal
Modal de edição com:
- **Preenchimento automático** de dados
- **Campos editáveis** com toggle
- **Validação robusta** antes do envio
- **Integração com API** para dados atualizados

---

## 9. Hooks Personalizados

### useClients
Gerencia o estado dos clientes:
- **Fetch de dados** da API
- **Gerenciamento de loading** e erros
- **Atualização de filtros** e paginação
- **Refresh automático** de dados

### useClientFilters
Gerencia o estado dos filtros:
- **Estado local** dos filtros
- **Formatação** para API
- **Validação** de filtros
- **Integração** com URL

---

## 10. Integração com API

### Endpoints Utilizados
- `GET /api/clients` - Listar clientes com filtros
- `POST /api/clients` - Criar novo cliente
- `GET /api/clients/:id` - Obter cliente específico
- `PUT /api/clients/:id` - Atualizar cliente
- `DELETE /api/clients/:id` - Deletar cliente

### Formato de Filtros
```typescript
// Filtros específicos por campo
where[name]=João&where[sector]=Technology

// Busca genérica
search=termo

// Paginação e ordenação
page=1&limit=20&sort=name&orderBy=asc
```

### Tratamento de Erros
- **Validação de formulário** com feedback visual
- **Tratamento de erros de API** com mensagens claras
- **Fallbacks** para dados não disponíveis
- **Loading states** para melhor UX

---

## 11. Validação e Máscaras

### Esquemas Zod
```typescript
// Exemplo de esquema de validação
export const createClientSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido").optional(),
  cnpj: z.string().length(14, "CNPJ deve ter 14 dígitos"),
  // ... outros campos
});
```

### Máscaras Automáticas
- **CNPJ**: 00.000.000/0000-00
- **Telefone**: (00) 00000-0000
- **CEP**: 00000-000

### Validação em Tempo Real
- **Feedback imediato** durante digitação
- **Validação de campos** interdependentes
- **Mensagens de erro** contextuais
- **Prevenção de envio** com dados inválidos

---

## 12. Sistema de Filtros

### Tipos de Filtros Disponíveis
1. **Filtros Específicos** (where[field]=value)
   - Nome, email, CNPJ, telefone, setor
   - CEP, endereço, cidade, estado, bairro

2. **Busca Genérica** (search=termo)
   - Busca em múltiplos campos
   - Case-insensitive
   - Busca parcial

3. **Paginação e Ordenação**
   - Página atual e limite por página
   - Campo de ordenação e direção

### Exemplos de Uso
```bash
# Filtro por nome específico
GET /api/clients?where[name]=João

# Filtro combinado
GET /api/clients?where[sector]=Technology&where[city]=São Paulo

# Busca genérica com paginação
GET /api/clients?search=maria&page=1&limit=10

# Ordenação personalizada
GET /api/clients?sort=name&orderBy=desc
```

---

## 13. Responsividade e Acessibilidade

### Design Responsivo
- **Mobile-first** approach
- **Breakpoints** para diferentes dispositivos
- **Layout adaptativo** para telas pequenas
- **Touch-friendly** para dispositivos móveis

### Acessibilidade
- **ARIA labels** apropriados
- **Navegação por teclado** completa
- **Contraste adequado** de cores
- **Feedback visual** e auditivo

---

## 14. Contribuindo

### Fluxo de Desenvolvimento
1. Fork do repositório
2. Crie uma branch de recurso (`git checkout -b feature/amazing-feature`)
3. Commit suas alterações (`git commit -m 'Add amazing feature'`)
4. Push para a branch (`git push origin feature/amazing-feature`)
5. Abra um Pull Request

### Padrões de Código
- Siga as melhores práticas do React e TypeScript
- Use componentes funcionais com hooks
- Implemente validação robusta com Zod
- Mantenha componentes pequenos e focados
- Use TypeScript para type safety
- Siga o padrão de nomenclatura estabelecido

---

## 15. Troubleshooting

### Problemas Comuns

#### Problemas de Build
```bash
# Limpe o cache
pnpm clean
rm -rf .next
pnpm install
pnpm build
```

#### Problemas de Dependências
```bash
# Reinstale as dependências
rm -rf node_modules
pnpm install
```

#### Problemas de API
- Verifique se o backend está rodando
- Confirme a URL da API no .env
- Verifique os logs do console do navegador

#### Problemas de Filtros
- Use o formato correto: `where[field]=value`
- Verifique se os campos existem na API
- Confirme a sintaxe dos parâmetros

---

## 16. Deploy

### Build de Produção
```bash
# Construa a aplicação
pnpm build

# Inicie o servidor de produção
pnpm start
```

### Deploy com Vercel
```bash
# Instale o Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy com Docker
```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 📝 Informações do Projeto
- **Tipo**: Implementação de Desafio de Código Frontend
- **Objetivo**: Demonstrar habilidades de desenvolvimento React e arquitetura frontend
- **Status**: Completo e funcional com funcionalidades avançadas
- **Licença**: MIT

## Autor 👨‍💻
**Kaiky Tupinambá** - Fullstack Developer

---
