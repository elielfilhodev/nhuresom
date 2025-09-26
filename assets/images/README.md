# Pasta de Imagens

Esta pasta contém todas as imagens utilizadas no site da Nhuresom.

## 📁 Estrutura Recomendada

```
assets/images/
├── gallery/           # Imagens da galeria
├── products/          # Imagens dos produtos
├── team/             # Fotos da equipe
├── logos/            # Logotipos e marcas
├── backgrounds/      # Imagens de fundo
└── icons/            # Ícones customizados
```

## 🖼️ Tipos de Imagem

### Galeria
- **Formato**: JPG, PNG, WebP
- **Tamanho**: Máximo 2MB
- **Dimensões**: 1200x800px (recomendado)
- **Qualidade**: Alta resolução

### Produtos
- **Formato**: JPG, PNG
- **Tamanho**: Máximo 1MB
- **Dimensões**: 800x600px
- **Background**: Transparente ou branco

### Equipe
- **Formato**: JPG, PNG
- **Tamanho**: Máximo 500KB
- **Dimensões**: 400x400px (quadrado)
- **Estilo**: Profissional

## 📝 Convenções de Nomenclatura

- **Galeria**: `gallery_violin_001.jpg`
- **Produtos**: `product_master_001.jpg`
- **Equipe**: `team_antonio_nhuresom.jpg`
- **Logos**: `logo_nhuresom.png`

## 🔧 Otimização

### Ferramentas Recomendadas
- **TinyPNG**: Compressão de imagens
- **Squoosh**: Otimização online
- **ImageOptim**: Otimização local

### Configurações
- **Qualidade**: 80-90%
- **Formato**: WebP (moderno), JPG (compatibilidade)
- **Lazy Loading**: Implementado no site

## 📱 Responsividade

As imagens são automaticamente redimensionadas para diferentes dispositivos:
- **Desktop**: Tamanho original
- **Tablet**: 75% do tamanho original
- **Mobile**: 50% do tamanho original

## 🚀 Upload

### Via Painel Admin
1. Acesse o painel administrativo
2. Vá em "Galeria"
3. Arraste e solte as imagens
4. As imagens serão automaticamente otimizadas

### Via Firebase Storage
1. Acesse o Firebase Console
2. Vá em "Storage"
3. Faça upload das imagens
4. Atualize o Firestore com os metadados

## 🔒 Segurança

- Todas as imagens são validadas antes do upload
- Tipos de arquivo permitidos: JPG, PNG, WebP
- Tamanho máximo: 5MB
- Verificação de malware (se configurado)

## 📊 Performance

- **Lazy Loading**: Imagens carregam conforme necessário
- **Compressão**: Automática via Firebase
- **CDN**: Distribuição global via Firebase
- **Cache**: Headers de cache configurados

## 🛠️ Manutenção

### Limpeza Regular
- Remover imagens não utilizadas
- Otimizar imagens antigas
- Atualizar metadados

### Backup
- Backup automático via Firebase
- Versionamento de imagens
- Restauração de versões anteriores

## 📞 Suporte

Para questões sobre imagens:
- **Email**: contato@nhuresom.com.br
- **Documentação**: Consulte o README principal
- **Firebase**: Consulte `docs/README-FIREBASE.md`
