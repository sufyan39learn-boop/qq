// Simple Client-Side Router for Clean URLs
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;
        this.init();
    }

    init() {
        // Listen for hash changes
        window.addEventListener('hashchange', () => this.handleRoute());
        
        // Handle initial load
        this.handleRoute();
    }

    register(path, handler) {
        this.routes[path] = handler;
    }

    navigate(path) {
        window.location.hash = path;
    }

    handleRoute() {
        const hash = window.location.hash.slice(1) || 'home';
        const [route, ...params] = hash.split('/');
        
        console.log('🧭 Navigating to:', route, params);
        
        this.currentRoute = route;
        
        // Update active nav link
        this.updateActiveNav(route);
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Close mobile sidebar
        this.closeMobileSidebar();
        
        // Route to appropriate page
        if (this.routes[route]) {
            this.routes[route](params);
        } else {
            console.warn('⚠️ Route not found:', route);
            this.navigate('home');
        }
    }

    updateActiveNav(route) {
        // Remove active class from all nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to current route
        const activeLink = document.querySelector(`.nav-link[href="#${route}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    closeMobileSidebar() {
        const sidebar = document.getElementById('sidebar');
        if (sidebar && window.innerWidth < 1024) {
            sidebar.classList.remove('open');
        }
    }

    getCurrentRoute() {
        return this.currentRoute;
    }

    getParams() {
        const hash = window.location.hash.slice(1) || 'home';
        const [, ...params] = hash.split('/');
        return params;
    }
}

// Create global router instance (after DOM is loaded)
window.router = null;
window.navigate = null;

// Initialize router after DOM loads
document.addEventListener('DOMContentLoaded', () => {
    window.router = new Router();
    
    // Helper function to navigate
    window.navigate = function(path) {
        router.navigate(path);
    };
    
    // Register routes
    registerRoutes();
    
    console.log('🧭 Router initialized');
});

// Function to register all routes
function registerRoutes() {
    // Register all page routes
    router.register('home', renderHomePage);
    router.register('radio', renderRadioPage);
    router.register('surahs', renderSurahsPage);
    router.register('surah-detail', renderSurahDetailPage);
    router.register('ayah-detail', renderAyahDetailPage);
    router.register('reciters', renderRecitersPage);
    router.register('reciter-detail', renderReciterDetailPage);
    router.register('mushaf', renderMushafPage);
    router.register('azkar', renderAzkarPage);
    router.register('duas', renderDuasPage);
    router.register('laylat-alqadr', renderLaylatAlQadrPage);
    
    console.log('✅ Routes registered');
}
