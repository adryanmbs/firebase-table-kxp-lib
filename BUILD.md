# Guia de Build e Publicação

## 📦 Build da Biblioteca

Para construir a biblioteca para produção:

```bash
ng build firebase-table-kxp-lib --configuration production
```

O resultado do build estará em: `dist/adryanmmm/firebase-table-kxp-lib/`

## ℹ️ Sobre Peer Dependencies

**Não se preocupe!** A partir do npm 7+ (Node.js 15+), as peer dependencies são instaladas **automaticamente** quando alguém instala sua biblioteca. 

Isso significa que os usuários só precisam fazer:
```bash
npm install @adryanmmm/firebase-table-kxp-lib
```

E todas as dependências necessárias (Firebase, Material, etc.) serão instaladas automaticamente! ✨

## 🧪 Testar a Biblioteca Localmente

Antes de publicar, você pode testar a biblioteca localmente usando `npm link`:

### 1. Na pasta da biblioteca (após o build):

```bash
cd dist/adryanmmm/firebase-table-kxp-lib
npm link
```

### 2. No projeto que vai usar a biblioteca:

```bash
npm link @adryanmmm/firebase-table-kxp-lib
```

### 3. Para desfazer o link:

```bash
# No projeto
npm unlink @adryanmmm/firebase-table-kxp-lib

# Na biblioteca
npm unlink
```

## 📤 Publicar no NPM

### Primeira vez publicando:

1. **Login no NPM** (se ainda não estiver logado):
```bash
npm login
```

2. **Verifique se o nome do pacote está disponível**:
```bash
npm search @adryanmmm/firebase-table-kxp-lib
```

3. **Build da biblioteca**:
```bash
ng build firebase-table-kxp-lib --configuration production
```

4. **Navegue até a pasta de distribuição**:
```bash
cd dist/adryanmmm/firebase-table-kxp-lib
```

5. **Publique no NPM**:
```bash
npm publish --access public
```

### Atualizações subsequentes:

1. **Atualize a versão no `package.json`** da biblioteca:
```json
{
  "version": "0.0.2"  // ou 0.1.0, 1.0.0, etc.
}
```

2. **Faça o build**:
```bash
ng build firebase-table-kxp-lib --configuration production
```

3. **Publique**:
```bash
cd dist/adryanmmm/firebase-table-kxp-lib
npm publish
```

## 🔄 Versionamento Semântico

Siga o padrão [Semantic Versioning](https://semver.org/):

- **MAJOR** (1.0.0): Mudanças incompatíveis na API
- **MINOR** (0.1.0): Novas funcionalidades compatíveis
- **PATCH** (0.0.1): Correções de bugs compatíveis

Exemplos:
```bash
# Correção de bug
npm version patch

# Nova funcionalidade
npm version minor

# Breaking change
npm version major
```

## 📋 Checklist antes de Publicar

- [ ] Todos os testes estão passando
- [ ] README.md está atualizado
- [ ] CHANGELOG.md foi atualizado (se existir)
- [ ] Versão foi incrementada corretamente
- [ ] Build está sem erros
- [ ] Testado localmente com `npm link`
- [ ] Peer dependencies estão corretas

## 🚀 Automatizar com Scripts

Você pode adicionar scripts no `package.json` raiz para facilitar:

```json
{
  "scripts": {
    "build:lib": "ng build firebase-table-kxp-lib --configuration production",
    "publish:lib": "npm run build:lib && cd dist/adryanmmm/firebase-table-kxp-lib && npm publish",
    "link:lib": "npm run build:lib && cd dist/adryanmmm/firebase-table-kxp-lib && npm link"
  }
}
```

Uso:
```bash
npm run build:lib    # Build
npm run link:lib     # Build + Link local
npm run publish:lib  # Build + Publish no NPM
```

## 📝 Tags Git

É uma boa prática criar tags no Git para cada versão publicada:

```bash
git tag -a v0.0.1 -m "Versão 0.0.1"
git push origin v0.0.1
```

## 🔍 Verificar a Publicação

Após publicar, você pode:

1. **Ver no NPM**:
   - https://www.npmjs.com/package/@adryanmmm/firebase-table-kxp-lib

2. **Instalar em um projeto teste**:
```bash
npm install @adryanmmm/firebase-table-kxp-lib
```

3. **Verificar informações do pacote**:
```bash
npm info @adryanmmm/firebase-table-kxp-lib
```

## ⚠️ Troubleshooting

### Erro: "Package name already exists"
- O nome do pacote já está sendo usado. Mude o nome no `package.json`

### Erro: "You must be logged in to publish"
```bash
npm login
```

### Erro: "402 Payment Required"
- Pacotes com escopo (@username/package) precisam de `--access public`:
```bash
npm publish --access public
```

### Build com erros
- Verifique os erros no console
- Execute `ng lint` para verificar problemas de código
- Certifique-se de que todas as dependências estão instaladas

## 📚 Recursos Úteis

- [NPM Publishing Guide](https://docs.npmjs.com/cli/v8/commands/npm-publish)
- [Angular Library Guide](https://angular.io/guide/creating-libraries)
- [Semantic Versioning](https://semver.org/)

