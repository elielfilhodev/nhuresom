# Guia de Segurança - Nhuresom

Este documento descreve as medidas de segurança implementadas no site da Nhuresom.

## 🔒 Medidas de Segurança Implementadas

### 1. Configuração Segura

#### Variáveis de Ambiente
- **Arquivo**: `config/env.example`
- **Proteção**: Dados sensíveis em variáveis de ambiente
- **Implementação**: Configuração por ambiente (dev/staging/prod)

#### Configuração Firebase
- **Arquivo**: `config/firebase-config-secure.js`
- **Proteção**: Chaves de API protegidas
- **Regras**: Firestore e Storage com validação

### 2. Sistema de Segurança

#### SecurityManager
- **Arquivo**: `assets/js/security.js`
- **Funcionalidades**:
  - Sanitização de inputs
  - Validação de dados
  - Rate limiting
  - Controle de tentativas de login
  - Timeout de sessão
  - Prevenção de XSS
  - Logs de segurança

#### Headers de Segurança
```javascript
// Headers implementados automaticamente
'X-Content-Type-Options': 'nosniff'
'X-Frame-Options': 'DENY'
'X-XSS-Protection': '1; mode=block'
'Strict-Transport-Security': 'max-age=31536000'
'Content-Security-Policy': 'default-src self'
```

### 3. Autenticação e Autorização

#### Login Seguro
- **Validação**: Inputs sanitizados e validados
- **Rate Limiting**: 5 tentativas por 15 minutos
- **Bloqueio**: Conta bloqueada após 5 tentativas
- **Logs**: Todas as tentativas registradas

#### Sessão Segura
- **Timeout**: 30 minutos de inatividade
- **Limpeza**: Dados sensíveis removidos automaticamente
- **Redirecionamento**: Logout automático

### 4. Proteção de Dados

#### Sanitização
- **HTML**: Tags perigosas removidas
- **Scripts**: Scripts maliciosos bloqueados
- **Atributos**: Atributos perigosos removidos
- **Comprimento**: Limites de caracteres

#### Validação
- **Email**: Regex de validação
- **Telefone**: Formato brasileiro
- **Nome**: Apenas letras e espaços
- **Senha**: Critérios de segurança

### 5. Prevenção de Ataques

#### XSS (Cross-Site Scripting)
- **Sanitização**: Inputs limpos
- **CSP**: Content Security Policy
- **Validação**: Dados validados
- **Escape**: Caracteres especiais escapados

#### CSRF (Cross-Site Request Forgery)
- **Tokens**: Tokens de validação
- **Headers**: Verificação de origem
- **SameSite**: Cookies seguros

#### SQL Injection
- **Firestore**: Queries parametrizadas
- **Validação**: Dados validados
- **Sanitização**: Inputs limpos

### 6. Rate Limiting

#### Configurações
- **Login**: 5 tentativas por 15 minutos
- **Contato**: 3 envios por 5 minutos
- **Upload**: 10 uploads por hora
- **API**: 100 requests por 15 minutos

#### Implementação
```javascript
// Exemplo de rate limiting
if (window.SecurityManager.isRateLimited(clientId, 5, 15 * 60 * 1000)) {
    showNotification('Muitas tentativas. Tente novamente em 15 minutos.', 'error');
    return;
}
```

### 7. Logs de Segurança

#### Eventos Registrados
- **Login**: Sucesso e falha
- **Upload**: Tentativas de upload
- **Erros**: Erros de segurança
- **Acesso**: Tentativas de acesso não autorizado

#### Formato dos Logs
```javascript
{
    timestamp: '2024-01-01T12:00:00.000Z',
    event: 'login_success',
    details: { username: 'admin' },
    userAgent: 'Mozilla/5.0...',
    url: 'https://nhuresom.com',
    ip: '192.168.1.1'
}
```

### 8. Configurações de Produção

#### Ambiente de Produção
- **Debug**: Desabilitado
- **Logs**: Apenas erros
- **Analytics**: Habilitado
- **Error Reporting**: Habilitado

#### Headers de Segurança
- **HTTPS**: Obrigatório
- **HSTS**: Habilitado
- **CSP**: Restritivo
- **Frame Options**: DENY

## 🛡️ Regras de Segurança Firebase

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Regras para galeria
    match /gallery/{document} {
      allow read: if true;
      allow write: if request.auth != null && 
                     request.auth.token.admin == true &&
                     isValidImage(request.resource.data);
    }
    
    // Funções de validação
    function isValidImage(data) {
      return data.keys().hasAll(['name', 'url', 'size', 'type']) &&
             data.size <= 5 * 1024 * 1024; // 5MB max
    }
  }
}
```

### Storage Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /gallery/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && 
                     request.auth.token.admin == true &&
                     isValidImageFile(request.resource);
    }
    
    function isValidImageFile(resource) {
      return resource.contentType.matches('image/.*') &&
             resource.size <= 5 * 1024 * 1024; // 5MB max
    }
  }
}
```

## 🔧 Configuração de Segurança

### 1. Variáveis de Ambiente

#### Desenvolvimento
```bash
# .env
FIREBASE_API_KEY=your_dev_api_key
FIREBASE_PROJECT_ID=nhuresom-dev
DEBUG=true
LOG_LEVEL=debug
```

#### Produção
```bash
# .env.production
FIREBASE_API_KEY=your_prod_api_key
FIREBASE_PROJECT_ID=nhuresom-prod
DEBUG=false
LOG_LEVEL=error
```

### 2. Configuração do Servidor

#### Headers de Segurança
```javascript
// Express.js example
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Strict-Transport-Security', 'max-age=31536000');
    next();
});
```

#### Rate Limiting
```javascript
// Express.js example
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Muitas tentativas. Tente novamente em 15 minutos.'
});

app.use('/api/', limiter);
```

## 📊 Monitoramento de Segurança

### 1. Logs de Segurança

#### Eventos Monitorados
- **Login**: Tentativas de login
- **Upload**: Uploads de arquivos
- **Erros**: Erros de segurança
- **Acesso**: Acessos não autorizados

#### Alertas
- **Múltiplas falhas**: 5 tentativas de login falhadas
- **Upload suspeito**: Arquivo muito grande
- **Acesso não autorizado**: Tentativa de acesso admin
- **Rate limit**: Muitas requisições

### 2. Métricas de Segurança

#### KPIs
- **Tentativas de login**: Por dia/semana
- **Taxa de sucesso**: Login bem-sucedido
- **Tempo de resposta**: Performance
- **Erros de segurança**: Por tipo

#### Dashboard
- **Gráficos**: Tentativas de login
- **Alertas**: Eventos de segurança
- **Estatísticas**: Métricas gerais
- **Relatórios**: Relatórios de segurança

## 🚨 Resposta a Incidentes

### 1. Procedimentos de Emergência

#### Comprometimento de Conta
1. **Bloquear**: Conta imediatamente
2. **Notificar**: Administrador
3. **Investigar**: Logs de acesso
4. **Restaurar**: Acesso seguro

#### Ataque DDoS
1. **Detectar**: Monitoramento
2. **Mitigar**: Rate limiting
3. **Bloquear**: IPs suspeitos
4. **Monitorar**: Continuamente

#### Vazamento de Dados
1. **Identificar**: Dados comprometidos
2. **Notificar**: Usuários afetados
3. **Corrigir**: Vulnerabilidade
4. **Prevenir**: Medidas adicionais

### 2. Contatos de Emergência

#### Equipe de Segurança
- **Email**: security@nhuresom.com.br
- **Telefone**: (11) 1234-5678
- **Slack**: #security-alerts
- **Discord**: #security-channel

#### Provedores
- **Firebase**: Firebase Support
- **Hosting**: Provedor de hospedagem
- **CDN**: Provedor de CDN
- **DNS**: Provedor de DNS

## 📋 Checklist de Segurança

### ✅ Configuração Inicial
- [ ] Variáveis de ambiente configuradas
- [ ] Firebase configurado corretamente
- [ ] Regras de segurança implementadas
- [ ] Headers de segurança configurados

### ✅ Desenvolvimento
- [ ] Inputs sanitizados
- [ ] Validação implementada
- [ ] Rate limiting ativo
- [ ] Logs de segurança funcionando

### ✅ Produção
- [ ] HTTPS habilitado
- [ ] Debug desabilitado
- [ ] Logs de erro ativos
- [ ] Monitoramento configurado

### ✅ Manutenção
- [ ] Logs revisados regularmente
- [ ] Atualizações de segurança
- [ ] Backup de dados
- [ ] Testes de segurança

## 🔄 Atualizações de Segurança

### Frequência
- **Diária**: Revisão de logs
- **Semanal**: Atualizações de dependências
- **Mensal**: Testes de segurança
- **Trimestral**: Auditoria completa

### Processo
1. **Identificar**: Vulnerabilidades
2. **Priorizar**: Por criticidade
3. **Corrigir**: Implementar correções
4. **Testar**: Validar correções
5. **Deploy**: Implementar em produção
6. **Monitorar**: Verificar funcionamento

## 📞 Suporte de Segurança

### Contato
- **Email**: security@nhuresom.com.br
- **Telefone**: (11) 1234-5678
- **Horário**: 24/7 para emergências
- **SLA**: 1 hora para críticos

### Recursos
- **Documentação**: Este guia
- **Treinamento**: Equipe de segurança
- **Ferramentas**: Ferramentas de segurança
- **Comunidade**: Fóruns de segurança

---

**Nhuresom** - Segurança em Primeiro Lugar 🛡️
