// API Configuration
const API_BASE = "http://localhost:8080/api";

// Auth helpers
const auth = {
    getToken: () => localStorage.getItem("token"),
    setToken: (token) => localStorage.setItem("token", token),
    removeToken: () => localStorage.removeItem("token"),
    getHeaders: () => {
        const token = auth.getToken();
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;
        return headers;
    }
};

// Generic API request
async function apiRequest(url, options = {}) {
    const response = await fetch(API_BASE + url, {
        headers: auth.getHeaders(),
        ...options
    });
    
    if (!response.ok) {
        if (response.status === 401) {
            auth.removeToken();
            if (window.location.pathname.includes('admin')) {
                window.location.reload();
            }
        }
        throw new Error(await response.text());
    }
    
    return response.json();
}

// Product API
const productAPI = {
    async getProducts(params = {}) {
        const query = new URLSearchParams(params).toString();
        return await apiRequest(`/products${query ? `?${query}` : ""}`);
    },
    
    async getProduct(id) {
        return await apiRequest(`/products/${id}`);
    },
    
    async createProduct(data) {
        return await apiRequest("/products", {
            method: "POST",
            body: JSON.stringify(data)
        });
    },
    
    async updateProduct(id, data) {
        return await apiRequest(`/products/${id}`, {
            method: "PUT",
            body: JSON.stringify(data)
        });
    },
    
    async deleteProduct(id) {
        return await apiRequest(`/products/${id}`, { method: "DELETE" });
    },
    
    async uploadImages(productId, files) {
        const formData = new FormData();
        files.forEach(file => formData.append("files", file));
        
        return await fetch(`${API_BASE}/products/${productId}/images`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${auth.getToken()}` },
            body: formData
        }).then(res => res.json());
    }
};

// Auth API
const authAPI = {
    async login(username, password) {
        return await apiRequest("/auth/login", {
            method: "POST",
            body: JSON.stringify({ username, password })
        });
    },
    
    logout() {
        auth.removeToken();
        if (window.location.pathname.includes('admin')) {
            window.location.href = 'admin.html';
        }
    }
};

// Utilities
const utils = {
    formatPrice(price) {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    },
    
    formatDate(dateString) {
        return new Intl.DateTimeFormat('vi-VN').format(new Date(dateString));
    },
    
    getTypeBadgeClass(type) {
        const badges = {
            'hot': 'badge-hot',
            'banchay': 'badge-banchay', 
            'moive': 'badge-moive'
        };
        return badges[type] || 'bg-secondary';
    }
};
