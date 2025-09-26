// Configuração Segura da Aplicação Nhuresom
// Este arquivo contém configurações sensíveis e deve ser protegido

class AppConfig {
    constructor() {
        this.environment = this.getEnvironment();
        this.config = this.loadConfig();
    }

    getEnvironment() {
        // Detecta o ambiente baseado na URL ou variável de ambiente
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
        const configs = {
            development: {
                // Configurações de desenvolvimento
                apiUrl: 'http://localhost:3000/api',
                debug: true,
                logLevel: 'debug',
                enableAnalytics: false,
                enableErrorReporting: false,
                sessionTimeout: 30 * 60 * 1000, // 30 minutos
                maxLoginAttempts: 5,
                lockoutDuration: 15 * 60 * 1000, // 15 minutos
                rateLimit: {
                    requests: 100,
                    window: 15 * 60 * 1000 // 15 minutos
                }
            },
            staging: {
                // Configurações de staging
                apiUrl: 'https://api-staging.nhuresom.com',
                debug: true,
                logLevel: 'info',
                enableAnalytics: true,
                enableErrorReporting: true,
                sessionTimeout: 20 * 60 * 1000, // 20 minutos
                maxLoginAttempts: 3,
                lockoutDuration: 30 * 60 * 1000, // 30 minutos
                rateLimit: {
                    requests: 50,
                    window: 15 * 60 * 1000 // 15 minutos
                }
            },
            production: {
                // Configurações de produção
                apiUrl: 'https://api.nhuresom.com',
                debug: false,
                logLevel: 'error',
                enableAnalytics: true,
                enableErrorReporting: true,
                sessionTimeout: 15 * 60 * 1000, // 15 minutos
                maxLoginAttempts: 3,
                lockoutDuration: 60 * 60 * 1000, // 1 hora
                rateLimit: {
                    requests: 30,
                    window: 15 * 60 * 1000 // 15 minutos
                }
            }
        };

        return configs[this.environment] || configs.development;
    }

    // Dados da empresa (protegidos)
    getCompanyData() {
        return {
            name: 'Nhuresom',
            legalName: 'Nhuresom Violinos Ltda',
            cnpj: 'XX.XXX.XXX/0001-XX', // CNPJ mascarado
            email: 'contato@nhuresom.com.br',
            phone: '(11) 1234-5678',
            address: {
                street: 'Rua da Música, 123',
                neighborhood: 'Centro',
                city: 'São Paulo',
                state: 'SP',
                zipCode: '01000-000',
                country: 'Brasil'
            },
            social: {
                website: 'https://nhuresom.com.br',
                instagram: '@nhuresom',
                facebook: 'nhuresom',
                youtube: 'nhuresom'
            },
            business: {
                founded: '1985',
                employees: '15-20',
                industry: 'Manufacturing',
                category: 'Musical Instruments'
            }
        };
    }

    // Configurações de segurança
    getSecurityConfig() {
        return {
            // Criptografia
            encryption: {
                algorithm: 'AES-256-GCM',
                keyLength: 32,
                ivLength: 16
            },
            
            // Validação
            validation: {
                emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                phoneRegex: /^\(\d{2}\)\s\d{4,5}-\d{4}$/,
                cnpjRegex: /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/,
                passwordMinLength: 8,
                passwordRequirements: {
                    uppercase: true,
                    lowercase: true,
                    numbers: true,
                    specialChars: true
                }
            },
            
            // Sanitização
            sanitization: {
                allowedTags: ['b', 'i', 'em', 'strong', 'p', 'br'],
                allowedAttributes: [],
                maxLength: {
                    name: 100,
                    email: 255,
                    phone: 20,
                    message: 1000
                }
            },
            
            // Headers de segurança
            securityHeaders: {
                'X-Content-Type-Options': 'nosniff',
                'X-Frame-Options': 'DENY',
                'X-XSS-Protection': '1; mode=block',
                'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
                'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://unpkg.com https://www.gstatic.com; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://api.nhuresom.com https://firebase.googleapis.com;"
            }
        };
    }

    // Configurações de privacidade
    getPrivacyConfig() {
        return {
            gdpr: {
                enabled: true,
                cookieConsent: true,
                dataRetention: 365, // dias
                rightToErasure: true,
                dataPortability: true
            },
            lgpd: {
                enabled: true,
                consentRequired: true,
                dataProcessing: {
                    purpose: 'Fornecimento de serviços e comunicação',
                    legalBasis: 'Consentimento e interesse legítimo',
                    retention: 365 // dias
                }
            },
            cookies: {
                essential: true,
                analytics: false,
                marketing: false,
                preferences: true
            }
        };
    }

    // Métodos de acesso seguro
    get(key) {
        if (key.includes('password') || key.includes('secret') || key.includes('key')) {
            console.warn('Tentativa de acesso a dados sensíveis:', key);
            return null;
        }
        return this.config[key];
    }

    getCompanyInfo() {
        return this.getCompanyData();
    }

    getSecuritySettings() {
        return this.getSecurityConfig();
    }

    getPrivacySettings() {
        return this.getPrivacyConfig();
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
window.AppConfig = new AppConfig();

// Export para módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AppConfig;
}
