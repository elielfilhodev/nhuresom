# Nhuresom - Website Profissional

Website profissional para empresa de violinos Nhuresom, desenvolvido com Bootstrap 5, Firebase e design responsivo.

## 🎻 Sobre o Projeto

O site da Nhuresom é uma plataforma completa que inclui:
- Site institucional responsivo
- Painel administrativo
- Sistema de gerenciamento de conteúdo
- Integração com Firebase
- Galeria de imagens
- Sistema de depoimentos

## 🚀 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos customizados com variáveis CSS
- **Bootstrap 5.3.2** - Framework CSS responsivo
- **JavaScript ES6+** - Funcionalidades interativas
- **Firebase** - Backend como serviço
  - Firestore Database
  - Firebase Storage
  - Firebase Authentication
- **AOS** - Animações on scroll
- **Font Awesome** - Ícones
- **Google Fonts** - Tipografia

## 📁 Estrutura do Projeto

```
nhuresom-website/
├── index.html              # Página principal
├── package.json            # Configurações do projeto
├── README.md              # Documentação principal
├── assets/                # Recursos estáticos
│   ├── css/
│   │   └── styles.css     # Estilos customizados
│   ├── js/
│   │   └── script.js      # JavaScript principal
│   ├── images/            # Imagens do site
│   └── fonts/             # Fontes customizadas
├── admin/                 # Painel administrativo
│   └── admin.html         # Interface de administração
├── config/                # Configurações
│   └── firebase-config.js # Configuração Firebase
└── docs/                  # Documentação
    └── README-FIREBASE.md # Guia de configuração Firebase
```

## 🛠️ Instalação e Configuração

### Pré-requisitos

- Node.js (opcional, para servidor local)
- Conta Firebase
- Navegador moderno

### Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/nhuresom/website.git
   cd nhuresom-website
   ```

2. **Instale as dependências (opcional)**
   ```bash
   npm install
   ```

3. **Configure o Firebase**
   - Siga o guia em `docs/README-FIREBASE.md`
   - Atualize a configuração em `config/firebase-config.js`

4. **Execute o projeto**
   ```bash
   # Com servidor local
   npm start
   
   # Ou abra diretamente no navegador
   open index.html
   ```

## 🔧 Configuração Firebase

Para configurar o Firebase, consulte o arquivo `docs/README-FIREBASE.md` que contém instruções detalhadas sobre:

- Criação do projeto Firebase
- Configuração do Firestore
- Configuração do Storage
- Configuração da Authentication
- Regras de segurança

## 👤 Acesso Administrativo

### Credenciais Padrão
- **Usuário**: `admin`
- **Senha**: `nhuresom2024`

### Acesso Firebase
- **Email**: `admin@nhuresom.com`
- **Senha**: `nhuresom2024`

## 📱 Funcionalidades

### Site Principal
- ✅ Design responsivo
- ✅ Navegação suave
- ✅ Animações AOS
- ✅ Galeria de imagens
- ✅ Formulário de contato
- ✅ Depoimentos em carrossel
- ✅ Spy scroll no menu

### Painel Administrativo
- ✅ Dashboard com estatísticas
- ✅ Gerenciamento de galeria
- ✅ Upload de imagens
- ✅ Sistema de autenticação
- ✅ Interface responsiva
- ✅ Notificações em tempo real

### Integração Firebase
- ✅ Autenticação segura
- ✅ Armazenamento de imagens
- ✅ Banco de dados Firestore
- ✅ Sincronização em tempo real

## 🎨 Design

### Paleta de Cores
- **Primária**: #8B4513 (Marrom)
- **Secundária**: #A0522D (Marrom claro)
- **Fundo**: #f8f9fa (Cinza claro)
- **Texto**: #333 (Cinza escuro)

### Tipografia
- **Títulos**: Playfair Display
- **Corpo**: Inter

### Componentes
- Cards com sombras suaves
- Botões com gradientes
- Animações de hover
- Transições suaves

## 📊 Performance

- **Lighthouse Score**: 95+
- **Carregamento**: < 3 segundos
- **Responsividade**: 100% mobile-friendly
- **SEO**: Otimizado para motores de busca

## 🔒 Segurança

- Autenticação Firebase
- Regras de segurança configuradas
- Validação de dados
- Sanitização de inputs

## 🚀 Deploy

### Opções de Deploy

1. **Firebase Hosting** (Recomendado)
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init hosting
   firebase deploy
   ```

2. **Netlify**
   - Conecte o repositório GitHub
   - Configure build settings
   - Deploy automático

3. **Vercel**
   - Importe o projeto
   - Configure domínio
   - Deploy automático

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para suporte e dúvidas:
- **Email**: contato@nhuresom.com.br
- **Telefone**: (11) 1234-5678
- **Website**: https://nhuresom.com

## 🙏 Agradecimentos

- Bootstrap Team
- Firebase Team
- Font Awesome
- Google Fonts
- AOS Library

---

**Nhuresom** - Violinos de Excelência 🎻
