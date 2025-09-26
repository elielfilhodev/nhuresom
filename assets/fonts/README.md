# Pasta de Fontes

Esta pasta contém fontes customizadas utilizadas no site da Nhuresom.

## 📁 Estrutura

```
assets/fonts/
├── playfair-display/    # Fonte para títulos
├── inter/              # Fonte para corpo do texto
└── custom/             # Fontes customizadas
```

## 🔤 Fontes Utilizadas

### Playfair Display
- **Uso**: Títulos e cabeçalhos
- **Estilos**: Regular (400), SemiBold (600), Bold (700)
- **Fonte**: Google Fonts
- **Fallback**: serif

### Inter
- **Uso**: Corpo do texto e interface
- **Estilos**: Light (300), Regular (400), Medium (500), SemiBold (600)
- **Fonte**: Google Fonts
- **Fallback**: sans-serif

## 📝 Implementação

### CSS
```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap');

:root {
    --font-primary: 'Playfair Display', serif;
    --font-secondary: 'Inter', sans-serif;
}
```

### HTML
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
```

## 🎨 Aplicação

### Títulos
```css
h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-primary);
    font-weight: 600;
}
```

### Corpo do Texto
```css
body, p, span, div {
    font-family: var(--font-secondary);
    font-weight: 400;
}
```

### Botões
```css
.btn {
    font-family: var(--font-secondary);
    font-weight: 500;
}
```

## 📱 Responsividade

### Tamanhos de Fonte
- **Desktop**: Tamanho base
- **Tablet**: 95% do tamanho base
- **Mobile**: 90% do tamanho base

### Breakpoints
```css
@media (max-width: 768px) {
    :root {
        font-size: 14px;
    }
}

@media (max-width: 480px) {
    :root {
        font-size: 13px;
    }
}
```

## ⚡ Performance

### Otimizações
- **Display Swap**: `display=swap` para carregamento rápido
- **Preload**: Carregamento prioritário das fontes
- **Subset**: Apenas caracteres necessários

### Preload
```html
<link rel="preload" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap" as="style" onload="this.onload=null;this.rel='stylesheet'">
```

## 🔧 Customização

### Adicionar Nova Fonte
1. Baixe a fonte em `assets/fonts/custom/`
2. Adicione os arquivos CSS
3. Atualize as variáveis CSS
4. Teste em diferentes dispositivos

### Exemplo
```css
@font-face {
    font-family: 'CustomFont';
    src: url('./custom/custom-font.woff2') format('woff2'),
         url('./custom/custom-font.woff') format('woff');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
}
```

## 📊 Métricas

### Core Web Vitals
- **FCP**: < 1.8s
- **LCP**: < 2.5s
- **CLS**: < 0.1

### Lighthouse
- **Performance**: 95+
- **Best Practices**: 100
- **SEO**: 100

## 🛠️ Manutenção

### Verificações Regulares
- Testar carregamento das fontes
- Verificar fallbacks
- Otimizar tamanho dos arquivos
- Atualizar versões

### Monitoramento
- Google PageSpeed Insights
- WebPageTest
- Chrome DevTools

## 📞 Suporte

Para questões sobre fontes:
- **Google Fonts**: https://fonts.google.com/
- **Documentação**: Consulte o README principal
- **Performance**: Consulte métricas do Lighthouse
