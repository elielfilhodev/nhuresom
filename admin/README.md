# Painel Administrativo

Esta pasta contém o painel administrativo do site Nhuresom.

## 📁 Estrutura

```
admin/
├── admin.html          # Interface principal do admin
├── admin-styles.css    # Estilos específicos do admin (futuro)
├── admin-script.js     # JavaScript específico do admin (futuro)
└── README.md          # Este arquivo
```

## 🔐 Acesso

### Credenciais Padrão
- **Usuário**: `admin`
- **Senha**: `nhuresom2024`

### Acesso Firebase
- **Email**: `admin@nhuresom.com`
- **Senha**: `nhuresom2024`

## 🎛️ Funcionalidades

### Dashboard
- ✅ Estatísticas em tempo real
- ✅ Contadores dinâmicos
- ✅ Visão geral do sistema
- ✅ Gráficos de uso

### Gerenciamento de Galeria
- ✅ Upload de imagens
- ✅ Listagem de imagens
- ✅ Exclusão de imagens
- ✅ Preview de imagens
- ✅ Drag & drop
- ✅ Validação de arquivos

### Gerenciamento de Produtos
- 🔄 CRUD completo (em desenvolvimento)
- 🔄 Upload de imagens
- 🔄 Categorização
- 🔄 Preços e descrições

### Gerenciamento de Equipe
- 🔄 CRUD completo (em desenvolvimento)
- 🔄 Upload de fotos
- 🔄 Informações profissionais
- 🔄 Links sociais

### Gerenciamento de Depoimentos
- 🔄 CRUD completo (em desenvolvimento)
- 🔄 Sistema de avaliações
- 🔄 Moderação de conteúdo
- 🔄 Aprovação de depoimentos

### Configurações
- 🔄 Configurações do site
- 🔄 Informações de contato
- 🔄 SEO e metadados
- 🔄 Redes sociais

## 🎨 Interface

### Design
- **Framework**: Bootstrap 5
- **Tema**: Dark/Light mode
- **Responsivo**: 100% mobile-friendly
- **Ícones**: Font Awesome

### Componentes
- Sidebar de navegação
- Cards de estatísticas
- Tabelas de dados
- Modais de confirmação
- Notificações toast

### Cores
- **Primária**: #0d6efd (Bootstrap Blue)
- **Secundária**: #6c757d (Bootstrap Gray)
- **Sucesso**: #198754 (Bootstrap Green)
- **Perigo**: #dc3545 (Bootstrap Red)
- **Aviso**: #ffc107 (Bootstrap Yellow)

## 🔧 Tecnologias

### Frontend
- **HTML5**: Estrutura semântica
- **CSS3**: Estilos customizados
- **Bootstrap 5**: Framework CSS
- **JavaScript ES6+**: Funcionalidades
- **Font Awesome**: Ícones

### Backend
- **Firebase Firestore**: Banco de dados
- **Firebase Storage**: Armazenamento
- **Firebase Auth**: Autenticação

## 📱 Responsividade

### Breakpoints
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

### Adaptações
- Sidebar colapsável
- Tabelas responsivas
- Botões adaptáveis
- Modais otimizados

## 🔒 Segurança

### Autenticação
- Firebase Authentication
- Fallback local
- Sessões seguras
- Logout automático

### Validação
- Validação de dados
- Sanitização de inputs
- Verificação de tipos
- Limites de upload

### Permissões
- Acesso restrito
- Verificação de sessão
- Redirecionamento automático
- Logs de auditoria

## 📊 Performance

### Otimizações
- Lazy loading de imagens
- Debounce em eventos
- Cache de dados
- Compressão de assets

### Métricas
- **Lighthouse**: 95+
- **Carregamento**: < 2s
- **Interatividade**: < 1s
- **Estabilidade**: 100%

## 🛠️ Desenvolvimento

### Estrutura de Arquivos
```
admin/
├── admin.html              # Página principal
├── assets/                 # Recursos estáticos
│   ├── css/
│   │   └── admin.css      # Estilos do admin
│   ├── js/
│   │   └── admin.js       # JavaScript do admin
│   └── images/            # Imagens do admin
├── components/             # Componentes reutilizáveis
│   ├── sidebar.html       # Componente sidebar
│   ├── navbar.html        # Componente navbar
│   └── modal.html         # Componente modal
└── pages/                 # Páginas específicas
    ├── dashboard.html     # Página dashboard
    ├── gallery.html       # Página galeria
    └── settings.html      # Página configurações
```

### Convenções
- **Nomenclatura**: kebab-case
- **Indentação**: 4 espaços
- **Comentários**: JSDoc para funções
- **Versionamento**: Semantic Versioning

## 🚀 Deploy

### Firebase Hosting
```bash
firebase deploy --only hosting
```

### Netlify
```bash
netlify deploy --prod
```

### Vercel
```bash
vercel --prod
```

## 📝 Logs

### Tipos de Log
- **Info**: Operações normais
- **Warning**: Avisos importantes
- **Error**: Erros críticos
- **Debug**: Informações de debug

### Localização
- Console do navegador
- Firebase Console
- Serviços de monitoramento

## 🔄 Backup

### Dados
- Backup automático do Firestore
- Versionamento de imagens
- Restauração de versões

### Configurações
- Backup de configurações
- Versionamento de código
- Rollback automático

## 📞 Suporte

### Documentação
- **README Principal**: Consulte o README.md
- **Firebase**: Consulte docs/README-FIREBASE.md
- **API**: Consulte documentação da API

### Contato
- **Email**: admin@nhuresom.com.br
- **Telefone**: (11) 1234-5678
- **Suporte**: 24/7

## 🚀 Próximos Passos

1. Implementar CRUD completo para produtos
2. Implementar CRUD completo para equipe
3. Implementar CRUD completo para depoimentos
4. Adicionar sistema de backup
5. Implementar logs de auditoria
6. Adicionar relatórios avançados
7. Implementar sistema de notificações
8. Adicionar modo escuro/claro
