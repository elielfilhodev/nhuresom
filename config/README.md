# Pasta de Configuração

Esta pasta contém arquivos de configuração do projeto Nhuresom.

## 📁 Estrutura

```
config/
├── firebase-config.js    # Configuração Firebase
├── app-config.js         # Configurações da aplicação
└── README.md            # Este arquivo
```

## 🔧 Arquivos de Configuração

### firebase-config.js
Configuração principal do Firebase incluindo:
- Chaves de API
- Configurações do projeto
- Estrutura de coleções
- Paths do Storage

### app-config.js (Futuro)
Configurações da aplicação incluindo:
- URLs da API
- Configurações de ambiente
- Chaves de terceiros
- Configurações de deploy

## 🔒 Segurança

### ⚠️ Importante
- **NUNCA** commite chaves de API reais
- Use variáveis de ambiente em produção
- Mantenha arquivos de configuração no `.gitignore`
- Use diferentes configurações para dev/prod

### Exemplo de Configuração Segura
```javascript
// config/firebase-config.js
const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY || "demo-key",
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || "demo.firebaseapp.com",
    projectId: process.env.FIREBASE_PROJECT_ID || "demo-project",
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "demo.appspot.com",
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "123456789",
    appId: process.env.FIREBASE_APP_ID || "1:123456789:web:demo"
};
```

## 🌍 Ambientes

### Desenvolvimento
- Configurações locais
- Chaves de teste
- Debug habilitado

### Produção
- Configurações otimizadas
- Chaves de produção
- Debug desabilitado

### Staging
- Configurações de teste
- Chaves de staging
- Debug parcial

## 📝 Variáveis de Ambiente

### .env (Local)
```bash
# Firebase
FIREBASE_API_KEY=your_api_key_here
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=1:123456789:web:your_app_id

# App
APP_NAME=Nhuresom
APP_VERSION=1.0.0
APP_ENV=development
```

### .env.production
```bash
# Firebase Production
FIREBASE_API_KEY=production_api_key
FIREBASE_AUTH_DOMAIN=nhuresom.firebaseapp.com
FIREBASE_PROJECT_ID=nhuresom-prod
FIREBASE_STORAGE_BUCKET=nhuresom-prod.appspot.com
FIREBASE_MESSAGING_SENDER_ID=987654321
FIREBASE_APP_ID=1:987654321:web:production_app_id

# App Production
APP_NAME=Nhuresom
APP_VERSION=1.0.0
APP_ENV=production
```

## 🔄 Gerenciamento de Configurações

### Desenvolvimento
1. Copie `.env.example` para `.env`
2. Preencha com suas configurações
3. Nunca commite o arquivo `.env`

### Produção
1. Configure variáveis de ambiente no servidor
2. Use serviços como Vercel, Netlify ou Firebase
3. Mantenha chaves seguras

### Exemplo de Uso
```javascript
// config/app-config.js
const config = {
    development: {
        apiUrl: 'http://localhost:3000',
        debug: true,
        logLevel: 'debug'
    },
    production: {
        apiUrl: 'https://api.nhuresom.com',
        debug: false,
        logLevel: 'error'
    }
};

export default config[process.env.NODE_ENV || 'development'];
```

## 🛠️ Ferramentas

### Gerenciamento de Variáveis
- **dotenv**: Carregamento de variáveis de ambiente
- **cross-env**: Compatibilidade entre sistemas
- **config**: Gerenciamento de configurações

### Validação
- **joi**: Validação de esquemas
- **yup**: Validação de formulários
- **ajv**: Validação JSON

## 📊 Monitoramento

### Logs
- Configurações de log por ambiente
- Níveis de log configuráveis
- Rotação de logs

### Métricas
- Configurações de monitoramento
- Alertas configuráveis
- Dashboards personalizados

## 🔧 Manutenção

### Atualizações
- Verificar atualizações de dependências
- Testar configurações em diferentes ambientes
- Documentar mudanças

### Backup
- Backup de configurações
- Versionamento de mudanças
- Restauração de versões anteriores

## 📞 Suporte

Para questões sobre configuração:
- **Documentação**: Consulte o README principal
- **Firebase**: Consulte `docs/README-FIREBASE.md`
- **Deploy**: Consulte guias de deploy

## 🚀 Próximos Passos

1. Implementar variáveis de ambiente
2. Configurar diferentes ambientes
3. Adicionar validação de configurações
4. Implementar monitoramento
5. Configurar CI/CD
