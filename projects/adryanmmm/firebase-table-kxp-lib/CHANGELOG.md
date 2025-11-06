# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Unreleased]

## [0.0.1] - 2024-11-03

### Adicionado
- ✨ Componente principal de tabela (`TableComponent`)
- 🔥 Integração completa com Firebase Firestore
- 📊 Sistema de paginação avançado (client-side e server-side)
- 🔍 Sistema de filtros:
  - Filtro por texto
  - Filtro por data
  - Filtro por igualdade (equals)
  - Filtros personalizados com dropdown
  - Função de filtro customizada (filterFn)
- ⚡ Fallback automático client-side quando índices compostos não existem
- 📈 Rastreamento automático de índices ausentes
- 🔗 Suporte a relações entre collections
- 🖼️ Suporte a exibição de imagens
- 🎯 Botões de ação customizáveis
- 📥 Sistema de exportação de dados
- 🎨 Interface Material Design responsiva
- 📝 Suporte a valores calculados
- 🔢 Suporte a arrays e propriedades aninhadas
- 💬 Tooltips para valores longos com charLimit
- 🎨 Customização de cores e estilos
- 📑 Sistema de tabs
- 🔄 Método público `reloadTable()` para atualização manual
- 📊 Query lengths para contar documentos relacionados

### Serviços
- `TableService` com métodos:
  - `getPaginated()` - Paginação otimizada
  - `getItems()` - Buscar todos os itens
  - `getItemsData()` - Buscar itens com filtros
  - `executeClientSideQuery()` - Fallback client-side
  - `deleteIndex()` - Deletar com reindexação
  - `dateFormatValidator()` - Validador de data
  - `operators` - Operadores de comparação

### Tipos
- `TableData` - Interface principal de configuração
- `Column` - Interface de configuração de colunas
- `Arrange` - Interface de arranjo (filtros e ordenação)
- `Condition` - Interface de condições where
- `Pagination` - Interface de paginação
- `FilterableOption` - Interface de opções filtráveis
- `Tab` e `TabData` - Interfaces para tabs
- `Image` - Interface para imagens

### Documentação
- README.md completo com exemplos
- USAGE_EXAMPLE.md com casos de uso detalhados
- BUILD.md com guia de publicação
- CHANGELOG.md

### Dependências Peer
- @angular/common ^15.0.0
- @angular/core ^15.0.0
- @angular/forms ^15.0.0
- @angular/router ^15.0.0
- @angular/material ^15.0.0
- @angular/cdk ^15.0.0
- @angular/fire ^7.0.0
- firebase ^9.0.0
- ngx-toastr ^16.0.0
- moment ^2.29.0
- ngx-mask ^15.0.0

## Tipos de Mudanças

- `Added` - para novas funcionalidades
- `Changed` - para mudanças em funcionalidades existentes
- `Deprecated` - para funcionalidades que serão removidas
- `Removed` - para funcionalidades removidas
- `Fixed` - para correção de bugs
- `Security` - para vulnerabilidades de segurança

[Unreleased]: https://github.com/adryanmmm/firebase-table-kxp-lib/compare/v0.0.1...HEAD
[0.0.1]: https://github.com/adryanmmm/firebase-table-kxp-lib/releases/tag/v0.0.1


