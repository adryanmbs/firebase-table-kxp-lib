# 📋 Próximos Passos

## ✅ O que foi feito

A migração do componente de tabela para a biblioteca foi concluída com sucesso! Foram criados:

### Estrutura da Biblioteca

```
projects/adryanmmm/firebase-table-kxp-lib/
├── src/
│   ├── lib/
│   │   ├── components/
│   │   │   └── table/
│   │   │       ├── table.component.ts
│   │   │       ├── table.component.html
│   │   │       ├── table.component.scss
│   │   │       └── table.component.spec.ts
│   │   ├── services/
│   │   │   ├── table.service.ts
│   │   │   └── table.service.spec.ts
│   │   ├── types/
│   │   │   └── Table.ts
│   │   ├── firebase-table-kxp-lib.module.ts
│   │   └── ...
│   └── public-api.ts
├── package.json (atualizado)
├── README.md (completo)
├── CHANGELOG.md
└── ...
```

### Documentação Criada

- ✅ **README.md** - Documentação completa da biblioteca
- ✅ **USAGE_EXAMPLE.md** - Exemplos detalhados de uso
- ✅ **BUILD.md** - Guia de build e publicação no NPM
- ✅ **CHANGELOG.md** - Histórico de versões
- ✅ **PROXIMOS_PASSOS.md** - Este arquivo

---

## 🚀 Como Publicar no NPM

### 1. Instale as Dependências

Primeiro, instale as dependências necessárias no projeto raiz:

```bash
npm install
```

### 2. Faça o Build da Biblioteca

```bash
ng build firebase-table-kxp-lib --configuration production
```

### 3. Teste Localmente (Opcional mas Recomendado)

Teste a biblioteca antes de publicar:

```bash
cd dist/adryanmmm/firebase-table-kxp-lib
npm link
```

Em outro projeto de teste:
```bash
npm link @adryanmmm/firebase-table-kxp-lib
```

### 4. Publique no NPM

```bash
# Faça login no NPM (se ainda não estiver)
npm login

# Build da biblioteca
ng build firebase-table-kxp-lib --configuration production

# Navegue até a pasta de distribuição
cd dist/adryanmmm/firebase-table-kxp-lib

# Publique (primeira vez)
npm publish --access public
```

### 5. Verifique a Publicação

Após publicar, verifique em:
- https://www.npmjs.com/package/@adryanmmm/firebase-table-kxp-lib

---

## 🔧 Configurações Necessárias Antes de Publicar

### 1. Configure o Git Repository

No `package.json` da biblioteca, atualize a URL do repositório:

```json
{
  "repository": {
    "type": "git",
    "url": "https://github.com/SEU-USUARIO/firebase-table-kxp-lib"
  }
}
```

### 2. Crie o Repositório no GitHub

```bash
# Inicialize o git (se ainda não tiver)
git init

# Adicione os arquivos
git add .
git commit -m "feat: migração completa do componente table para biblioteca"

# Adicione o remote
git remote add origin https://github.com/SEU-USUARIO/firebase-table-kxp-lib.git

# Push
git push -u origin main
```

### 3. Configure o .gitignore

Certifique-se de que o `.gitignore` inclui:

```
# Dependências
node_modules/
package-lock.json

# Build
dist/
*.tgz

# IDEs
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
```

### 4. Configure o .npmignore (opcional)

Crie um `.npmignore` na raiz da biblioteca para excluir arquivos desnecessários do pacote publicado:

```
# Source files
src/
*.ts
!*.d.ts

# Tests
*.spec.ts
*.spec.js

# Config files
tsconfig.json
tsconfig.spec.json
karma.conf.js
```

---

## 📦 Como Usar em Outro Projeto

Após publicar, outros desenvolvedores (ou você mesmo) poderão usar assim:

### 1. Instalar (npm 7+ instala tudo automaticamente!)

```bash
npm install @adryanmmm/firebase-table-kxp-lib
```

✅ **Pronto!** No npm 7+ (Node.js 15+), todas as peer dependencies são instaladas automaticamente.

### 2. (Apenas para npm 6 ou anterior)

Se alguém ainda usar npm 6, precisará instalar as peer dependencies manualmente:

```bash
npm install @angular/fire firebase ngx-toastr moment ngx-mask @angular/material @angular/cdk
```

**Nota:** A maioria dos desenvolvedores já usa npm 7+, então na prática isso raramente é necessário.

### 3. Configurar no Módulo

```typescript
import { FirebaseTableKxpLibModule } from '@adryanmmm/firebase-table-kxp-lib';

@NgModule({
  imports: [
    // ...
    FirebaseTableKxpLibModule
  ]
})
export class AppModule { }
```

### 4. Usar no Componente

```typescript
import { TableData } from '@adryanmmm/firebase-table-kxp-lib';

// Configurar tableData
```

```html
<lib-table [data]="tableData" [downloadTable]="downloadTable"></lib-table>
```

---

## ⚠️ Problemas Conhecidos e Soluções

### 1. Erros de Lint sobre Firebase

Os erros de lint sobre módulos do Firebase (`@angular/fire/compat/firestore`, etc.) são **normais e esperados** durante o desenvolvimento da biblioteca. Eles serão resolvidos quando a biblioteca for instalada em um projeto que tenha essas dependências peer instaladas.

**Não se preocupe com esses erros de lint no desenvolvimento da biblioteca.**

### 2. DefaultDialogComponent

O método `deleteIndex` do `TableService` usa um `DefaultDialogComponent` que precisa ser passado como parâmetro. No projeto que usar a biblioteca, você precisa criar ou fornecer este componente.

**Solução:** Atualize a chamada para passar o componente de diálogo:

```typescript
await this.tableService.deleteIndex(id, collection, DefaultDialogComponent);
```

---

## 🎯 Melhorias Futuras (Roadmap)

### Versão 0.1.0
- [ ] Adicionar testes unitários completos
- [ ] Adicionar testes e2e
- [ ] Suporte a temas customizáveis
- [ ] Documentação com exemplos interativos (Storybook)

### Versão 0.2.0
- [ ] Suporte a edição inline
- [ ] Drag & drop para reordenação
- [ ] Suporte a agrupamento de linhas
- [ ] Exportação para PDF
- [ ] Suporte a gráficos inline

### Versão 1.0.0
- [ ] API estável e documentada
- [ ] 100% de cobertura de testes
- [ ] Performance otimizada
- [ ] Exemplos completos de integração
- [ ] Suporte a múltiplas versões do Angular

---

## 📊 Scripts Úteis

Adicione estes scripts ao `package.json` raiz para facilitar o trabalho:

```json
{
  "scripts": {
    "build:lib": "ng build firebase-table-kxp-lib --configuration production",
    "watch:lib": "ng build firebase-table-kxp-lib --watch",
    "test:lib": "ng test firebase-table-kxp-lib",
    "lint:lib": "ng lint firebase-table-kxp-lib",
    "link:lib": "npm run build:lib && cd dist/adryanmmm/firebase-table-kxp-lib && npm link",
    "publish:lib": "npm run build:lib && cd dist/adryanmmm/firebase-table-kxp-lib && npm publish",
    "version:patch": "cd projects/adryanmmm/firebase-table-kxp-lib && npm version patch",
    "version:minor": "cd projects/adryanmmm/firebase-table-kxp-lib && npm version minor",
    "version:major": "cd projects/adryanmmm/firebase-table-kxp-lib && npm version major"
  }
}
```

**Uso:**
```bash
# Build
npm run build:lib

# Watch mode para desenvolvimento
npm run watch:lib

# Testar localmente
npm run link:lib

# Incrementar versão e publicar
npm run version:patch  # 0.0.1 -> 0.0.2
npm run build:lib
npm run publish:lib
```

---

## 📝 Checklist Final Antes de Publicar

- [ ] Código está funcionando e testado
- [ ] README.md está completo e atualizado
- [ ] CHANGELOG.md está atualizado
- [ ] Versão no package.json está correta
- [ ] Repository URL está configurado
- [ ] Testado com npm link em projeto real
- [ ] Build está sem erros: `npm run build:lib`
- [ ] Logado no NPM: `npm whoami`
- [ ] .gitignore está configurado
- [ ] LICENSE está incluído (MIT recomendado)
- [ ] Commit está feito: `git commit -am "release: v0.0.1"`
- [ ] Tag criado: `git tag v0.0.1`
- [ ] Push feito: `git push && git push --tags`

---

## 💡 Dicas

1. **Use Conventional Commits** para mensagens de commit:
   - `feat:` - Nova funcionalidade
   - `fix:` - Correção de bug
   - `docs:` - Apenas documentação
   - `style:` - Formatação
   - `refactor:` - Refatoração
   - `test:` - Testes
   - `chore:` - Tarefas gerais

2. **Versionamento Semântico**:
   - `PATCH` (0.0.x): Correções de bugs
   - `MINOR` (0.x.0): Novas funcionalidades (compatível)
   - `MAJOR` (x.0.0): Breaking changes

3. **Sempre teste antes de publicar**:
   ```bash
   npm run build:lib
   npm run link:lib
   # Teste em projeto real
   npm run publish:lib
   ```

---

## 🎉 Pronto!

Sua biblioteca está pronta para ser publicada! Boa sorte! 🚀

Se tiver dúvidas, consulte:
- [README.md](./projects/adryanmmm/firebase-table-kxp-lib/README.md)
- [USAGE_EXAMPLE.md](./USAGE_EXAMPLE.md)
- [BUILD.md](./BUILD.md)

