// Firebase Configuration for Nhuresom Admin Panel
// Replace with your actual Firebase configuration

const firebaseConfig = {
    // Your Firebase project configuration
    apiKey: "AIzaSyBXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
    authDomain: "nhuresom-admin.firebaseapp.com",
    projectId: "nhuresom-admin",
    storageBucket: "nhuresom-admin.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdefghijklmnopqrstuv"
};

// Firebase Collections Structure
const COLLECTIONS = {
    GALLERY: 'gallery',
    PRODUCTS: 'products',
    TEAM: 'team',
    TESTIMONIALS: 'testimonials',
    SETTINGS: 'settings'
};

// Firebase Storage Paths
const STORAGE_PATHS = {
    GALLERY: 'gallery/',
    TEAM: 'team/',
    PRODUCTS: 'products/'
};

// Default admin credentials (for fallback)
const DEFAULT_ADMIN = {
    username: 'admin',
    password: 'nhuresom2024',
    email: 'admin@nhuresom.com'
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { firebaseConfig, COLLECTIONS, STORAGE_PATHS, DEFAULT_ADMIN };
}
