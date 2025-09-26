// Configuração Segura do Firebase
// Este arquivo contém configurações Firebase com proteção de dados sensíveis

class FirebaseConfig {
    constructor() {
        this.environment = this.getEnvironment();
        this.config = this.loadConfig();
        this.validateConfig();
    }

    getEnvironment() {
        const hostname = window.location.hostname;
        
        if (hostname === 'localhost' || hostname === '127.0.0.1') {
            return 'development';
        } else if (hostname.includes('staging') || hostname.includes('test')) {
            return 'staging';
        } else {
            return 'production';
        }
    }

    loadConfig() {
        // Configurações por ambiente
        const configs = {
            development: {
                apiKey: process.env.FIREBASE_API_KEY || "AIzaSyBXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
                authDomain: process.env.FIREBASE_AUTH_DOMAIN || "nhuresom-dev.firebaseapp.com",
                projectId: process.env.FIREBASE_PROJECT_ID || "nhuresom-dev",
                storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "nhuresom-dev.appspot.com",
                messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "123456789012",
                appId: process.env.FIREBASE_APP_ID || "1:123456789012:web:abcdefghijklmnopqrstuv",
                measurementId: process.env.FIREBASE_MEASUREMENT_ID || "G-XXXXXXXXXX"
            },
            staging: {
                apiKey: process.env.FIREBASE_API_KEY || "AIzaSyBXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
                authDomain: process.env.FIREBASE_AUTH_DOMAIN || "nhuresom-staging.firebaseapp.com",
                projectId: process.env.FIREBASE_PROJECT_ID || "nhuresom-staging",
                storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "nhuresom-staging.appspot.com",
                messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "123456789012",
                appId: process.env.FIREBASE_APP_ID || "1:123456789012:web:abcdefghijklmnopqrstuv",
                measurementId: process.env.FIREBASE_MEASUREMENT_ID || "G-XXXXXXXXXX"
            },
            production: {
                apiKey: process.env.FIREBASE_API_KEY || "AIzaSyBXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
                authDomain: process.env.FIREBASE_AUTH_DOMAIN || "nhuresom-prod.firebaseapp.com",
                projectId: process.env.FIREBASE_PROJECT_ID || "nhuresom-prod",
                storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "nhuresom-prod.appspot.com",
                messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "123456789012",
                appId: process.env.FIREBASE_APP_ID || "1:123456789012:web:abcdefghijklmnopqrstuv",
                measurementId: process.env.FIREBASE_MEASUREMENT_ID || "G-XXXXXXXXXX"
            }
        };

        return configs[this.environment] || configs.development;
    }

    validateConfig() {
        const required = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
        
        for (const key of required) {
            if (!this.config[key] || this.config[key].includes('XXX')) {
                console.warn(`Configuração Firebase incompleta: ${key}`);
            }
        }
    }

    // Regras de segurança do Firestore
    getFirestoreRules() {
        return `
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
    
    // Regras para produtos
    match /products/{document} {
      allow read: if true;
      allow write: if request.auth != null && 
                     request.auth.token.admin == true &&
                     isValidProduct(request.resource.data);
    }
    
    // Regras para equipe
    match /team/{document} {
      allow read: if true;
      allow write: if request.auth != null && 
                     request.auth.token.admin == true &&
                     isValidTeamMember(request.resource.data);
    }
    
    // Regras para depoimentos
    match /testimonials/{document} {
      allow read: if true;
      allow create: if isValidTestimonial(request.resource.data);
      allow update, delete: if request.auth != null && 
                              request.auth.token.admin == true;
    }
    
    // Regras para configurações
    match /settings/{document} {
      allow read: if true;
      allow write: if request.auth != null && 
                     request.auth.token.admin == true;
    }
    
    // Funções de validação
    function isValidImage(data) {
      return data.keys().hasAll(['name', 'url', 'size', 'type']) &&
             data.name is string &&
             data.url is string &&
             data.size is number &&
             data.type is string &&
             data.size <= 5 * 1024 * 1024; // 5MB max
    }
    
    function isValidProduct(data) {
      return data.keys().hasAll(['name', 'description', 'price']) &&
             data.name is string &&
             data.description is string &&
             data.price is number &&
             data.price > 0;
    }
    
    function isValidTeamMember(data) {
      return data.keys().hasAll(['name', 'position']) &&
             data.name is string &&
             data.position is string;
    }
    
    function isValidTestimonial(data) {
      return data.keys().hasAll(['name', 'testimonial']) &&
             data.name is string &&
             data.testimonial is string &&
             data.testimonial.size() <= 1000;
    }
  }
}`;
    }

    // Regras de segurança do Storage
    getStorageRules() {
        return `
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Regras para galeria
    match /gallery/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && 
                     request.auth.token.admin == true &&
                     isValidImageFile(request.resource);
    }
    
    // Regras para produtos
    match /products/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && 
                     request.auth.token.admin == true &&
                     isValidImageFile(request.resource);
    }
    
    // Regras para equipe
    match /team/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && 
                     request.auth.token.admin == true &&
                     isValidImageFile(request.resource);
    }
    
    // Funções de validação
    function isValidImageFile(resource) {
      return resource.contentType.matches('image/.*') &&
             resource.size <= 5 * 1024 * 1024; // 5MB max
    }
  }
}`;
    }

    // Configurações de segurança
    getSecurityConfig() {
        return {
            // Autenticação
            auth: {
                providers: ['email', 'password'],
                requireEmailVerification: true,
                passwordMinLength: 8,
                maxLoginAttempts: 5,
                lockoutDuration: 15 * 60 * 1000, // 15 minutos
                sessionTimeout: 30 * 60 * 1000 // 30 minutos
            },
            
            // Firestore
            firestore: {
                enablePersistence: true,
                cacheSizeBytes: 50 * 1024 * 1024, // 50MB
                enableNetwork: true,
                enableOffline: true
            },
            
            // Storage
            storage: {
                maxFileSize: 5 * 1024 * 1024, // 5MB
                allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
                enableCompression: true,
                enableEncryption: true
            },
            
            // Analytics
            analytics: {
                enabled: this.environment === 'production',
                anonymizeIp: true,
                respectDoNotTrack: true,
                enableDebug: this.environment === 'development'
            }
        };
    }

    // Métodos de acesso
    getConfig() {
        return this.config;
    }

    getRules() {
        return {
            firestore: this.getFirestoreRules(),
            storage: this.getStorageRules()
        };
    }

    getSecuritySettings() {
        return this.getSecurityConfig();
    }

    // Validação de ambiente
    isDevelopment() {
        return this.environment === 'development';
    }

    isProduction() {
        return this.environment === 'production';
    }

    isStaging() {
        return this.environment === 'staging';
    }
}

// Instância global
window.FirebaseConfig = new FirebaseConfig();

// Export para módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FirebaseConfig;
}
