# Configuração Firebase - Nhuresom Admin Panel

## 📋 Pré-requisitos

1. Conta no Google Firebase
2. Projeto Firebase criado
3. Firestore Database habilitado
4. Firebase Storage habilitado
5. Firebase Authentication habilitado

## 🔧 Configuração do Firebase

### 1. Criar Projeto Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Clique em "Adicionar projeto"
3. Nome do projeto: `nhuresom-admin`
4. Siga as instruções para criar o projeto

### 2. Configurar Firestore Database

1. No console Firebase, vá em "Firestore Database"
2. Clique em "Criar banco de dados"
3. Escolha "Iniciar no modo de teste"
4. Selecione uma localização (ex: us-central1)

### 3. Configurar Firebase Storage

1. No console Firebase, vá em "Storage"
2. Clique em "Começar"
3. Aceite as regras padrão
4. Selecione a mesma localização do Firestore

### 4. Configurar Firebase Authentication

1. No console Firebase, vá em "Authentication"
2. Clique em "Começar"
3. Vá na aba "Sign-in method"
4. Habilite "Email/Password"
5. Clique em "Salvar"

### 5. Obter Configuração do Projeto

1. No console Firebase, vá em "Configurações do projeto" (ícone de engrenagem)
2. Role até "Seus aplicativos"
3. Clique em "Adicionar app" > "Web" (ícone `</>`)
4. Nome do app: `nhuresom-admin`
5. Copie a configuração Firebase

### 6. Atualizar Configuração no Código

Substitua a configuração em `index.html` e `admin.html`:

```javascript
const firebaseConfig = {
    apiKey: "SUA_API_KEY_AQUI",
    authDomain: "seu-projeto.firebaseapp.com",
    projectId: "seu-projeto-id",
    storageBucket: "seu-projeto.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdefghijklmnop"
};
```

## 👤 Configurar Usuário Admin

### Opção 1: Firebase Authentication

1. No console Firebase, vá em "Authentication"
2. Clique em "Adicionar usuário"
3. Email: `admin@nhuresom.com`
4. Senha: `nhuresom2024`
5. Clique em "Adicionar usuário"

### Opção 2: Fallback Local

O sistema também funciona com:
- Usuário: `admin`
- Senha: `nhuresom2024`

## 📁 Estrutura do Firestore

### Coleção: `gallery`
```javascript
{
    name: "violin1.jpg",
    url: "https://firebasestorage.googleapis.com/...",
    size: 1024000,
    uploadedAt: timestamp,
    type: "image/jpeg"
}
```

### Coleção: `products`
```javascript
{
    name: "Nhuresom Master",
    description: "Violino premium para profissionais",
    features: ["Madeira de Abeto Europeu", "Acabamento Verniz Francês"],
    price: 15000,
    category: "premium",
    imageUrl: "https://firebasestorage.googleapis.com/...",
    createdAt: timestamp,
    updatedAt: timestamp
}
```

### Coleção: `team`
```javascript
{
    name: "Antonio Nhuresom",
    position: "Fundador & Mestre Luthier",
    description: "35 anos de experiência na criação de violinos",
    imageUrl: "https://firebasestorage.googleapis.com/...",
    socialLinks: {
        linkedin: "https://linkedin.com/in/antonio",
        instagram: "https://instagram.com/antonio"
    },
    createdAt: timestamp
}
```

### Coleção: `testimonials`
```javascript
{
    name: "João Santos",
    position: "Violinista da Orquestra Sinfônica",
    testimonial: "O violino Nhuresom Master superou todas as minhas expectativas...",
    rating: 5,
    createdAt: timestamp
}
```

### Coleção: `settings`
```javascript
{
    companyName: "Nhuresom",
    email: "contato@nhuresom.com.br",
    phone: "(11) 1234-5678",
    address: "Rua da Música, 123",
    siteTitle: "Nhuresom - Violinos de Excelência",
    siteDescription: "Violinos de excelência para músicos que buscam a perfeição",
    updatedAt: timestamp
}
```

## 🔒 Regras de Segurança

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all documents
    match /{document=**} {
      allow read: if true;
    }
    
    // Allow write access only to authenticated users
    match /{document=**} {
      allow write: if request.auth != null;
    }
  }
}
```

### Storage Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Allow read access to all files
    match /{allPaths=**} {
      allow read: if true;
    }
    
    // Allow write access only to authenticated users
    match /{allPaths=**} {
      allow write: if request.auth != null;
    }
  }
}
```

## 🚀 Funcionalidades Implementadas

### ✅ Galeria
- Upload de imagens para Firebase Storage
- Armazenamento de metadados no Firestore
- Listagem de imagens
- Exclusão de imagens
- Preview de imagens

### ✅ Autenticação
- Login com Firebase Auth
- Fallback para autenticação local
- Logout seguro
- Verificação de sessão

### ✅ Dashboard
- Estatísticas em tempo real
- Contadores dinâmicos
- Visão geral do sistema

## 🔧 Troubleshooting

### Erro: "Firebase not initialized"
- Verifique se a configuração Firebase está correta
- Certifique-se de que o Firebase está carregado antes de usar

### Erro: "Permission denied"
- Verifique as regras de segurança do Firestore
- Certifique-se de que o usuário está autenticado

### Erro: "Storage permission denied"
- Verifique as regras de segurança do Storage
- Certifique-se de que o usuário está autenticado

### Imagens não carregam
- Verifique se o Firebase Storage está configurado
- Verifique as regras de segurança do Storage
- Certifique-se de que as URLs estão corretas

## 📞 Suporte

Para dúvidas sobre a configuração Firebase:
1. Consulte a [documentação oficial](https://firebase.google.com/docs)
2. Verifique o console do navegador para erros
3. Teste as regras de segurança no console Firebase

## 🔄 Próximos Passos

1. Implementar CRUD completo para produtos
2. Implementar CRUD completo para equipe
3. Implementar CRUD completo para depoimentos
4. Adicionar validação de dados
5. Implementar backup automático
6. Adicionar logs de auditoria
