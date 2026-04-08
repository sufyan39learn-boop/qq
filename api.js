// API Base URL
const API_BASE = 'https://quran.yousefheiba.com/api';

// API Client with advanced caching
class APIClient {
    constructor() {
        this.memoryCache = new Map(); // In-memory cache
        this.cacheExpiry = 3600000; // 1 hour
        this.pendingRequests = new Map(); // Prevent duplicate requests
        this.localStorageCacheKey = 'quran_api_cache';
        this.maxRetries = 3;
        this.retryDelay = 1000;
        
        // Load localStorage cache on init
        this.loadLocalStorageCache();
    }

    // Load cached data from localStorage
    loadLocalStorageCache() {
        try {
            const cached = localStorage.getItem(this.localStorageCacheKey);
            if (cached) {
                const parsedCache = JSON.parse(cached);
                Object.entries(parsedCache).forEach(([key, value]) => {
                    // Only load if not expired
                    if (Date.now() - value.timestamp < this.cacheExpiry) {
                        this.memoryCache.set(key, value);
                    }
                });
                console.log('📦 Loaded cache from localStorage:', this.memoryCache.size, 'entries');
            }
        } catch (error) {
            console.error('Failed to load cache from localStorage:', error);
        }
    }

    // Save cache to localStorage
    saveToLocalStorage() {
        try {
            const cacheObj = {};
            this.memoryCache.forEach((value, key) => {
                cacheObj[key] = value;
            });
            localStorage.setItem(this.localStorageCacheKey, JSON.stringify(cacheObj));
        } catch (error) {
            console.error('Failed to save cache to localStorage:', error);
        }
    }

    // Generic fetch with advanced caching and duplicate prevention
    async fetch(endpoint, options = {}) {
        const cacheKey = `${endpoint}${JSON.stringify(options)}`;
        
        // Check memory cache first
        if (this.memoryCache.has(cacheKey)) {
            const cached = this.memoryCache.get(cacheKey);
            if (Date.now() - cached.timestamp < this.cacheExpiry) {
                console.log('📦 Memory cache hit:', endpoint);
                return cached.data;
            } else {
                // Remove expired cache
                this.memoryCache.delete(cacheKey);
            }
        }

        // Check if there's already a pending request for this endpoint
        if (this.pendingRequests.has(cacheKey)) {
            console.log('⏳ Waiting for pending request:', endpoint);
            return await this.pendingRequests.get(cacheKey);
        }

        // Create new request promise
        const requestPromise = this.fetchWithRetry(endpoint, options, cacheKey);
        this.pendingRequests.set(cacheKey, requestPromise);

        try {
            const data = await requestPromise;
            return data;
        } finally {
            // Remove from pending requests
            this.pendingRequests.delete(cacheKey);
        }
    }

    // Fetch with retry logic
    async fetchWithRetry(endpoint, options, cacheKey, retryCount = 0) {
        try {
            const url = endpoint.startsWith('http') ? endpoint : `${API_BASE}${endpoint}`;
            console.log('🌐 Fetching:', url);
            
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            
            // Sanitize data to prevent XSS
            const sanitizedData = this.sanitizeData(data);
            
            // Cache the response in memory
            this.memoryCache.set(cacheKey, {
                data: sanitizedData,
                timestamp: Date.now()
            });

            // Save to localStorage (async, non-blocking)
            setTimeout(() => this.saveToLocalStorage(), 0);

            return sanitizedData;
        } catch (error) {
            console.error('❌ API Error:', error);
            
            // Retry logic
            if (retryCount < this.maxRetries) {
                console.log(`🔄 Retrying... (${retryCount + 1}/${this.maxRetries})`);
                await this.delay(this.retryDelay * (retryCount + 1));
                return this.fetchWithRetry(endpoint, options, cacheKey, retryCount + 1);
            }
            
            throw error;
        }
    }

    // Sanitize data to prevent XSS
    sanitizeData(data) {
        if (typeof data === 'string') {
            return this.sanitizeHTML(data);
        } else if (Array.isArray(data)) {
            return data.map(item => this.sanitizeData(item));
        } else if (typeof data === 'object' && data !== null) {
            const sanitized = {};
            Object.keys(data).forEach(key => {
                sanitized[key] = this.sanitizeData(data[key]);
            });
            return sanitized;
        }
        return data;
    }

    sanitizeHTML(str) {
        if (typeof str !== 'string') return str;
        const temp = document.createElement('div');
        temp.textContent = str;
        return temp.innerHTML;
    }

    // Delay helper for retry
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Clear all caches
    clearCache() {
        this.memoryCache.clear();
        this.pendingRequests.clear();
        localStorage.removeItem(this.localStorageCacheKey);
        console.log('🗑️ All caches cleared');
    }

    // Clear expired cache entries
    clearExpiredCache() {
        const now = Date.now();
        let cleared = 0;
        this.memoryCache.forEach((value, key) => {
            if (now - value.timestamp >= this.cacheExpiry) {
                this.memoryCache.delete(key);
                cleared++;
            }
        });
        if (cleared > 0) {
            console.log(`🗑️ Cleared ${cleared} expired cache entries`);
            this.saveToLocalStorage();
        }
    }

    // Specific API methods
    async getRadio() {
        return this.fetch('/radio');
    }

    async getPrayerTimes() {
        return this.fetch('/getPrayerTimes');
    }

    async getSurahs() {
        return this.fetch('/surahs');
    }

    async getAyah(number) {
        return this.fetch(`/ayah?number=${number}`);
    }

    async getSurahAudio(reciterId, surahId) {
        return this.fetch(`/surahAudio?reciter=${reciterId}&id=${surahId}`);
    }

    async getReciters() {
        return this.fetch('/reciters');
    }

    async getReciterAudio(reciterId) {
        return this.fetch(`/reciterAudio?reciter_id=${reciterId}`);
    }

    async getQuranPagesImage() {
        return this.fetch('/quranPagesImage');
    }

    async getQuranPagesText(page) {
        return this.fetch(`/quranPagesText?page=${page}`);
    }

    async getAzkar() {
        return this.fetch('/azkar');
    }

    async getDuas() {
        return this.fetch('/duas');
    }

    async getLaylatAlQadr() {
        return this.fetch('/laylatAlQadr');
    }
}

// Create global API instance
window.api = new APIClient();
