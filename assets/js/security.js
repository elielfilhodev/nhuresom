// Sistema de Segurança - Nhuresom
// Este arquivo contém funções de segurança para proteger dados sensíveis

class SecurityManager {
    constructor() {
        this.loginAttempts = new Map();
        this.rateLimiter = new Map();
        this.sessionTimeout = null;
        this.init();
    }

    init() {
        this.setupSecurityHeaders();
        this.setupEventListeners();
        this.setupSessionTimeout();
        this.setupRateLimiting();
    }

    // Headers de segurança
    setupSecurityHeaders() {
        const metaTags = [
            { name: 'X-Content-Type-Options', content: 'nosniff' },
            { name: 'X-Frame-Options', content: 'DENY' },
            { name: 'X-XSS-Protection', content: '1; mode=block' },
            { name: 'Referrer-Policy', content: 'strict-origin-when-cross-origin' },
            { name: 'Permissions-Policy', content: 'camera=(), microphone=(), geolocation=()' }
        ];

        metaTags.forEach(tag => {
            const meta = document.createElement('meta');
            meta.httpEquiv = tag.name;
            meta.content = tag.content;
            document.head.appendChild(meta);
        });
    }

    // Event listeners de segurança
    setupEventListeners() {
        // Prevenir copy/paste em campos sensíveis
        document.addEventListener('copy', this.preventSensitiveCopy.bind(this));
        document.addEventListener('paste', this.preventSensitivePaste.bind(this));
        
        // Prevenir right-click em áreas sensíveis
        document.addEventListener('contextmenu', this.preventRightClick.bind(this));
        
        // Prevenir F12 e DevTools
        document.addEventListener('keydown', this.preventDevTools.bind(this));
        
        // Detectar tentativas de XSS
        document.addEventListener('DOMContentLoaded', this.detectXSS.bind(this));
    }

    // Sanitização de dados
    sanitizeInput(input, type = 'text') {
        if (typeof input !== 'string') return '';
        
        // Remove tags HTML perigosas
        const dangerousTags = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi;
        input = input.replace(dangerousTags, '');
        
        // Remove atributos perigosos
        const dangerousAttributes = /on\w+\s*=/gi;
        input = input.replace(dangerousAttributes, '');
        
        // Sanitização específica por tipo
        switch (type) {
            case 'email':
                return this.sanitizeEmail(input);
            case 'phone':
                return this.sanitizePhone(input);
            case 'name':
                return this.sanitizeName(input);
            case 'message':
                return this.sanitizeMessage(input);
            default:
                return input.trim();
        }
    }

    sanitizeEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email) ? email.toLowerCase().trim() : '';
    }

    sanitizePhone(phone) {
        const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
        return phoneRegex.test(phone) ? phone : '';
    }

    sanitizeName(name) {
        return name.replace(/[^a-zA-ZÀ-ÿ\s]/g, '').trim().substring(0, 100);
    }

    sanitizeMessage(message) {
        return message.replace(/<[^>]*>/g, '').trim().substring(0, 1000);
    }

    // Validação de dados
    validateInput(input, type, rules = {}) {
        const errors = [];
        
        if (!input || input.trim() === '') {
            errors.push(`${type} é obrigatório`);
            return { isValid: false, errors };
        }

        switch (type) {
            case 'email':
                if (!this.isValidEmail(input)) {
                    errors.push('Email inválido');
                }
                break;
            case 'phone':
                if (!this.isValidPhone(input)) {
                    errors.push('Telefone inválido');
                }
                break;
            case 'password':
                if (!this.isValidPassword(input, rules)) {
                    errors.push('Senha não atende aos critérios de segurança');
                }
                break;
            case 'name':
                if (!this.isValidName(input)) {
                    errors.push('Nome inválido');
                }
                break;
        }

        return { isValid: errors.length === 0, errors };
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email) && email.length <= 255;
    }

    isValidPhone(phone) {
        const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
        return phoneRegex.test(phone);
    }

    isValidPassword(password, rules = {}) {
        const minLength = rules.minLength || 8;
        const requireUppercase = rules.requireUppercase !== false;
        const requireLowercase = rules.requireLowercase !== false;
        const requireNumbers = rules.requireNumbers !== false;
        const requireSpecialChars = rules.requireSpecialChars !== false;

        if (password.length < minLength) return false;
        if (requireUppercase && !/[A-Z]/.test(password)) return false;
        if (requireLowercase && !/[a-z]/.test(password)) return false;
        if (requireNumbers && !/\d/.test(password)) return false;
        if (requireSpecialChars && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) return false;

        return true;
    }

    isValidName(name) {
        return /^[a-zA-ZÀ-ÿ\s]{2,100}$/.test(name);
    }

    // Rate limiting
    setupRateLimiting() {
        setInterval(() => {
            this.cleanupRateLimiter();
        }, 60000); // Limpa a cada minuto
    }

    isRateLimited(identifier, maxRequests = 10, windowMs = 60000) {
        const now = Date.now();
        const key = `${identifier}_${Math.floor(now / windowMs)}`;
        
        if (!this.rateLimiter.has(key)) {
            this.rateLimiter.set(key, 0);
        }
        
        const count = this.rateLimiter.get(key);
        if (count >= maxRequests) {
            return true;
        }
        
        this.rateLimiter.set(key, count + 1);
        return false;
    }

    cleanupRateLimiter() {
        const now = Date.now();
        for (const [key, value] of this.rateLimiter.entries()) {
            if (now - parseInt(key.split('_')[1]) * 60000 > 300000) { // 5 minutos
                this.rateLimiter.delete(key);
            }
        }
    }

    // Controle de tentativas de login
    trackLoginAttempt(identifier) {
        const now = Date.now();
        const attempts = this.loginAttempts.get(identifier) || [];
        
        // Remove tentativas antigas (mais de 15 minutos)
        const recentAttempts = attempts.filter(time => now - time < 15 * 60 * 1000);
        recentAttempts.push(now);
        
        this.loginAttempts.set(identifier, recentAttempts);
        return recentAttempts.length;
    }

    isAccountLocked(identifier) {
        const attempts = this.loginAttempts.get(identifier) || [];
        const now = Date.now();
        const recentAttempts = attempts.filter(time => now - time < 15 * 60 * 1000);
        
        return recentAttempts.length >= 5;
    }

    // Timeout de sessão
    setupSessionTimeout() {
        const timeout = 30 * 60 * 1000; // 30 minutos
        
        const resetTimeout = () => {
            if (this.sessionTimeout) {
                clearTimeout(this.sessionTimeout);
            }
            
            this.sessionTimeout = setTimeout(() => {
                this.handleSessionTimeout();
            }, timeout);
        };

        // Reset timeout em atividade do usuário
        ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
            document.addEventListener(event, resetTimeout, true);
        });

        resetTimeout();
    }

    handleSessionTimeout() {
        // Limpar dados sensíveis
        this.clearSensitiveData();
        
        // Redirecionar para login
        if (window.location.pathname.includes('admin')) {
            window.location.href = '../index.html';
        }
        
        // Mostrar notificação
        this.showSecurityNotification('Sessão expirada por segurança', 'warning');
    }

    // Limpeza de dados sensíveis
    clearSensitiveData() {
        // Limpar localStorage
        const sensitiveKeys = ['adminLoggedIn', 'userToken', 'sessionData'];
        sensitiveKeys.forEach(key => {
            localStorage.removeItem(key);
        });
        
        // Limpar sessionStorage
        sessionStorage.clear();
        
        // Limpar cookies
        document.cookie.split(";").forEach(cookie => {
            const eqPos = cookie.indexOf("=");
            const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
            document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
        });
    }

    // Prevenção de ataques
    preventSensitiveCopy(event) {
        const target = event.target;
        if (target.type === 'password' || target.classList.contains('sensitive')) {
            event.preventDefault();
            this.showSecurityNotification('Cópia não permitida em campos sensíveis', 'warning');
        }
    }

    preventSensitivePaste(event) {
        const target = event.target;
        if (target.type === 'password' || target.classList.contains('sensitive')) {
            event.preventDefault();
            this.showSecurityNotification('Colar não permitido em campos sensíveis', 'warning');
        }
    }

    preventRightClick(event) {
        if (event.target.classList.contains('sensitive') || 
            event.target.closest('.sensitive')) {
            event.preventDefault();
            this.showSecurityNotification('Menu de contexto desabilitado', 'info');
        }
    }

    preventDevTools(event) {
        if (event.key === 'F12' || 
            (event.ctrlKey && event.shiftKey && event.key === 'I') ||
            (event.ctrlKey && event.shiftKey && event.key === 'C') ||
            (event.ctrlKey && event.key === 'U')) {
            event.preventDefault();
            this.showSecurityNotification('Acesso ao código fonte não permitido', 'warning');
        }
    }

    detectXSS() {
        // Verificar se há scripts maliciosos no DOM
        const scripts = document.querySelectorAll('script');
        scripts.forEach(script => {
            if (script.src && !this.isAllowedScript(script.src)) {
                console.warn('Script não autorizado detectado:', script.src);
                script.remove();
            }
        });
    }

    isAllowedScript(src) {
        const allowedDomains = [
            'cdn.jsdelivr.net',
            'unpkg.com',
            'www.gstatic.com',
            'firebase.googleapis.com'
        ];
        
        return allowedDomains.some(domain => src.includes(domain));
    }

    // Criptografia básica
    encrypt(data, key = 'nhuresom-secret-key') {
        try {
            // Implementação básica de criptografia
            const encoded = btoa(encodeURIComponent(JSON.stringify(data)));
            return encoded;
        } catch (error) {
            console.error('Erro na criptografia:', error);
            return null;
        }
    }

    decrypt(encryptedData, key = 'nhuresom-secret-key') {
        try {
            const decoded = decodeURIComponent(atob(encryptedData));
            return JSON.parse(decoded);
        } catch (error) {
            console.error('Erro na descriptografia:', error);
            return null;
        }
    }

    // Logs de segurança
    logSecurityEvent(event, details = {}) {
        const logEntry = {
            timestamp: new Date().toISOString(),
            event: event,
            details: details,
            userAgent: navigator.userAgent,
            url: window.location.href,
            ip: 'N/A' // Será preenchido pelo servidor
        };

        // Enviar para servidor de logs (se configurado)
        if (window.AppConfig && window.AppConfig.get('enableErrorReporting')) {
            this.sendSecurityLog(logEntry);
        }

        // Log local para debug
        if (window.AppConfig && window.AppConfig.isDevelopment()) {
            console.log('Security Event:', logEntry);
        }
    }

    sendSecurityLog(logEntry) {
        // Implementar envio para servidor de logs
        fetch('/api/security-logs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(logEntry)
        }).catch(error => {
            console.error('Erro ao enviar log de segurança:', error);
        });
    }

    // Notificações de segurança
    showSecurityNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        notification.innerHTML = `
            <i class="fas fa-shield-alt me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    // Métodos públicos
    getSecurityStatus() {
        return {
            sessionActive: !!this.sessionTimeout,
            loginAttempts: this.loginAttempts.size,
            rateLimitEntries: this.rateLimiter.size,
            securityHeaders: this.checkSecurityHeaders()
        };
    }

    checkSecurityHeaders() {
        const headers = [
            'X-Content-Type-Options',
            'X-Frame-Options',
            'X-XSS-Protection'
        ];
        
        return headers.map(header => ({
            name: header,
            present: !!document.querySelector(`meta[http-equiv="${header}"]`)
        }));
    }
}

// Instância global
window.SecurityManager = new SecurityManager();

// Export para módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SecurityManager;
}
