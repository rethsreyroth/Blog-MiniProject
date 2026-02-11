// API Configuration
const API_BASE_URL = 'https://blogs2.csm.linkpc.net/api/v1';

// Get Auth Token
function getAuthToken() {
    return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
}

// Get User Data
function getUserData() {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
}

// Check Authentication
function checkAuth() {
    const token = getAuthToken();
    if (!token) {
        window.location.href = '../login.html';
        return false;
    }
    return true;
}

// Initialize page
function initPage() {
    if (!checkAuth()) return;
    
    loadUserInfo();
    setupEventListeners();
}

// Load User Info
function loadUserInfo() {
    const user = getUserData();
    if (user) {
        const userNameElements = document.querySelectorAll('#userName, .user-name');
        userNameElements.forEach(el => {
            el.textContent = user.fullname || user.name || 'User';
        });
        
        // Load user avatar if available
        if (user.avatar) {
            const avatarElements = document.querySelectorAll('.user-avatar');
            avatarElements.forEach(el => {
                el.innerHTML = `<img src="${user.avatar}" alt="${user.name}">`;
            });
        }
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            sidebar.classList.toggle('active');
        });
        
        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                if (!sidebar.contains(e.target) && sidebar.classList.contains('active')) {
                    sidebar.classList.remove('active');
                }
            }
        });
    }
    
    // My Article dropdown toggle
    const myArticleLink = document.getElementById('myArticleLink');
    const articleSubmenu = document.getElementById('articleSubmenu');
    
    if (myArticleLink && articleSubmenu) {
        myArticleLink.addEventListener('click', function(e) {
            e.preventDefault();
            articleSubmenu.classList.toggle('show');
        });
    }
    
    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }
}

// Logout Function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        sessionStorage.removeItem('authToken');
        window.location.href = '../login.html';
    }
}

// API Request Helper
async function apiRequest(endpoint, options = {}) {
    const token = getAuthToken();
    
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
        }
    };
    
    const finalOptions = {
        ...defaultOptions,
        ...options,
        headers: {
            ...defaultOptions.headers,
            ...options.headers
        }
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, finalOptions);
        const data = await response.json();
        
        // Handle unauthorized
        if (response.status === 401) {
            logout();
            return null;
        }
        
        if (!response.ok) {
            throw new Error(data.message || 'Request failed');
        }
        
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Format Date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Format Date with Time
function formatDateTime(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
}

// Truncate Text
function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// Show Loading
function showLoading(container) {
    container.innerHTML = `
        <div class="loading-spinner">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        </div>
    `;
}

// Show Error
function showError(container, message) {
    container.innerHTML = `
        <div class="alert alert-danger" role="alert">
            <i class="bi bi-exclamation-triangle"></i> ${message}
        </div>
    `;
}

// Show Empty State
function showEmptyState(container, message) {
    container.innerHTML = `
        <div class="empty-state">
            <i class="bi bi-inbox"></i>
            <p>${message}</p>
        </div>
    `;
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}

// Export functions for use in other scripts
window.blogAdmin = {
    BASE_URL,
    getAuthToken,
    getUserData,
    checkAuth,
    apiRequest,
    formatDate,
    formatDateTime,
    truncateText,
    showLoading,
    showError,
    showEmptyState,
    logout
};
