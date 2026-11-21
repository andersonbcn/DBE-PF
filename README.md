# DBE-PF - Sistema Administrativo de E-commerce (Livraria Leitura Mágica)

**Equipe / Alunos (Polo SLS):**
- Anderson Valadares Pinto (20251PL.TSIAD0018)
- Antonio Carlos Davila (20251PL.TSIAD0039)
- Leticia Heller Chioato (20251PL.TSIAD0079)
- Thainá Farias da Silva (20251PL.TSIAD0074)

**Disciplina:** Desenvolvimento Back-End (DBE) - Projeto Final (Semanas 5 e 6)
**Professor:** Prof. Dr. Marcelo Siedler
**Aplicação Online:** [https://dbe.tsiad.com.br](https://dbe.tsiad.com.br)
**Repositório Gitea:** [https://gitea.tsiad.com.br/anderson/DBE-PF.git](https://gitea.tsiad.com.br/anderson/DBE-PF.git)

---

## 📖 Sobre o Projeto

Sistema administrativo completo para gerenciamento de um e-commerce de livraria online (**Leitura Mágica**), desenvolvido como **Projeto Final** da disciplina de Desenvolvimento Back-End.

A aplicação foi construída sobre a arquitetura MVC (Model-View-Controller) no lado do servidor utilizando **Node.js**, **Express**, **MongoDB (Mongoose)**, **EJS (Embedded JavaScript)** e estilização responsiva com **Bootstrap 5**. O sistema implementa operações completas de **CRUD (Create, Read, Update, Delete)** e **mecanismo de pesquisa/filtragem dinâmica com Expressões Regulares (RegExp)** para as 3 entidades do domínio.

---

## 🛠️ Tecnologias Utilizadas

- **Node.js 18+**: Ambiente de execução JavaScript no servidor com suporte a **ES Modules** (`"type": "module"`).
- **Express.js 4**: Framework para criação de rotas HTTP, middlewares e renderização dinâmica.
- **MongoDB + Mongoose 8**: Banco de dados NoSQL orientado a documentos com validações de Schemas e métodos nativos (`create`, `find`, `findById`, `findByIdAndUpdate`, `findByIdAndDelete`).
- **EJS (Embedded JavaScript)**: Mecanismo de templates dinâmicos com componentes padronizados (`partials/header` e `partials/footer`).
- **Bootstrap 5.3 & Bootstrap Icons (CDN)**: Framework CSS responsivo para uma interface administrativa moderna e acessível.
- **Progressive Web App (PWA)**: Manifest, Service Worker e splash screens para instalação como app nativo em Android e iOS.
- **CloudPanel + Cloudflare (VPS)**: Hospedagem em VPS com proxy reverso Nginx e certificado SSL seguro.


---

## 🗃️ Entidades e Modelos do Sistema

O sistema contempla as **3 entidades completas** exigidas pelas diretrizes do projeto:

### 1. Livros (`Livro`)
Representa o catálogo de produtos disponíveis na livraria:
- `titulo` (String, obrigatório, até 180 caracteres)
- `autor` (String, obrigatório, até 120 caracteres)
- `isbn` (String, obrigatório)
- `categoria` (String, enum: *ficcao, nao-ficcao, romance, tecnologia, academico, infantil*)
- `preco` (Number, obrigatório, maior ou igual a zero)
- `estoque` (Number, obrigatório, controle de unidades)
- `descricao` (String, sinopse da obra)
- `imagem` (String, caminho relativo da capa em `/imagens/...`)

### 2. Clientes (`Cliente`)
Representa a base de clientes e destinatários das compras:
- `nome` (String, obrigatório, até 150 caracteres)
- `cpf` (String, obrigatório)
- `email` (String, obrigatório, minúsculo)
- `telefone` (String, contato/WhatsApp)
- `cep`, `rua`, `numero`, `complemento`, `bairro`, `cidade`, `estado` (Endereço completo de entrega)

### 3. Pedidos (`Pedido`)
Representa o fluxo de vendas e pedidos da loja:
- `numero` (String, identificador único do pedido, ex: `#10045`)
- `data` (Date, data de emissão)
- `clienteNome` (String, cliente associado)
- `status` (String, enum: *Pendente, Enviado, Entregue, Cancelado*)
- `itens` (Array de itens com `titulo`, `preco` e `quantidade`)
- `total` (Number, valor total do pedido)
- `observacoes` (String, observações do pedido)

Todos os modelos utilizam `timestamps` automáticos (`createdAt`, `updatedAt`).

---

## 📁 Estrutura de Pastas

```
DBE-PF/
├── views/
│   ├── dashboard/
│   │   └── index.ejs       # Painel administrativo com métricas
│   ├── livros/
│   │   ├── add.ejs         # Cadastro de livros
│   │   ├── detalhe.ejs     # Ficha da obra com capa
│   │   ├── edit.ejs        # Edição de livros (ID readonly)
│   │   └── lst.ejs         # Listagem e busca por Regex
│   ├── pedidos/
│   │   ├── add.ejs         # Lançamento de pedidos
│   │   ├── detalhe.ejs     # Ficha de pedidos e itens
│   │   ├── edit.ejs        # Atualização de status (ID readonly)
│   │   └── lst.ejs         # Listagem e busca por Regex
│   ├── clientes/
│   │   ├── add.ejs         # Cadastro de clientes
│   │   ├── detalhe.ejs     # Ficha do cliente
│   │   ├── edit.ejs        # Edição de clientes (ID readonly)
│   │   └── lst.ejs         # Listagem e busca por Regex
│   ├── partials/
│   │   ├── footer.ejs      # Rodapé padronizado
│   │   └── header.ejs      # Navbar responsiva e Bootstrap
│   └── erro.ejs            # Páginas de erro amigáveis (404 e 500)
├── public/
│   ├── imagens/            # Capas reais dos livros e ícones
│   └── sw.js               # Service Worker (cache offline e estratégias Network/Cache-First)
├── icons/                  # Ícones PWA (16×16 até 512×512, maskable)
├── splash/                 # Splash screens iOS para iPhone e iPad (portrait + landscape)
├── .gitignore
├── app.js                  # Configuração do Express, EJS e Mongoose
├── favicon.ico             # Ícone padrão do navegador
├── manifest.json           # Web App Manifest (PWA)
├── meta-tags.html          # Referência das meta tags PWA inseridas no header
├── package.json            # Metadados e dependências
├── seed.js                 # Carga inicial do banco de dados (comando `npm run seed`)
├── seedData.js             # Dados iniciais usados automaticamente pelo app.js
└── README.md               # Documentação técnica do projeto
```

---

## 📱 Progressive Web App (PWA)

A aplicação suporta instalação como **app nativo** em dispositivos Android e iOS.

### Funcionalidades PWA implementadas:

| Recurso | Detalhe |
|---|---|
| `manifest.json` | Nome, cores, `start_url`, ícones `any` e `maskable` |
| `public/sw.js` | Service Worker com cache offline |
| `icons/` | 14 tamanhos de ícone (16 × 16 até 512 × 512) |
| `splash/` | 20 splash screens para iPhone e iPad (portrait + landscape) |
| Meta tags iOS | `apple-mobile-web-app-capable`, `apple-touch-icon`, `apple-touch-startup-image` |
| `theme-color` | Amarelo `#fbc801` integrado à barra do sistema |

### Estratégia do Service Worker:

- **Network-First** para navegação HTML — dados sempre atualizados
- **Cache-First** para assets estáticos (Bootstrap CSS/JS, ícones, imagens)
- Limpeza automática de caches antigos ao atualizar a versão (`leitura-magica-v1`)

---

## 🚀 Como Executar Localmente

### Pré-requisitos

- **Node.js 18+**
- **MongoDB** escutando em `127.0.0.1:27017`

### Passos:

1. **Clone o repositório:**
   ```bash
   git clone https://gitea.tsiad.com.br/anderson/DBE-PF.git
   cd DBE-PF
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Popule o banco com dados de teste (opcional):**
   ```bash
   npm run seed
   ```
   > O `app.js` já popula o banco automaticamente na inicialização se as coleções estiverem vazias (usando `upsert`, não apaga dados existentes). O comando `npm run seed` é útil para forçar a sincronização manualmente.

4. **Inicie o servidor:**
   - Modo padrão:
     ```bash
     npm start
     ```
   - Modo de desenvolvimento (watch mode):
     ```bash
     npm run dev
     ```

5. **Acesse no navegador:**
   [http://localhost:3001](http://localhost:3001)

---

## 🌐 Configuração na VPS (CloudPanel + Nginx)

1. **Proxy Reverso no CloudPanel:**
   - Domínio configurado: `dbe.tsiad.com.br`
   - Redirecionamento configurado para: `http://127.0.0.1:3001`

2. **Execução Contínua via PM2:**
   ```bash
   pm2 start app.js --name "dbe-livraria"
   pm2 save
   ```

3. **População automática do banco:**
   Ao iniciar, o `app.js` verifica se as coleções (`livros`, `clientes`, `pedidos`) estão vazias e, se estiver, insere automaticamente os dados iniciais via `upsert`. Isso garante que os dados não sumam após reinicialização do MongoDB ou da VPS. Dados já cadastrados no banco são preservados (não são sobrescritos).