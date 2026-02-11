// Dashboard JavaScript

// Load Dashboard Data
async function loadDashboard() {
    try {
        // Load stats
        loadStats();
        
        // Load recent articles
        loadRecentArticles();
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

// Load Stats
async function loadStats() {
    try {
        const stats = await blogAdmin.apiRequest('/stats');
        
        if (stats) {
            document.getElementById('totalArticles').textContent = stats.totalArticles || 0;
            document.getElementById('totalViews').textContent = stats.totalViews || 0;
            document.getElementById('totalCategories').textContent = stats.totalCategories || 0;
            document.getElementById('totalLikes').textContent = stats.totalLikes || 0;
        }
    } catch (error) {
        console.error('Error loading stats:', error);
        // Set default values on error
        document.getElementById('totalArticles').textContent = '0';
        document.getElementById('totalViews').textContent = '0';
        document.getElementById('totalCategories').textContent = '0';
        document.getElementById('totalLikes').textContent = '0';
    }
}

// Load Recent Articles
async function loadRecentArticles() {
    const container = document.getElementById('recentArticles');
    
    try {
        const response = await blogAdmin.apiRequest('/articles?limit=6&sort=-createdAt');
        
        if (response && response.articles && response.articles.length > 0) {
            renderArticles(response.articles, container);
        } else {
            blogAdmin.showEmptyState(container, 'No articles found');
        }
    } catch (error) {
        console.error('Error loading articles:', error);
        blogAdmin.showError(container, 'Failed to load articles');
    }
}

// Render Articles
function renderArticles(articles, container) {
    container.innerHTML = articles.map(article => createArticleCard(article)).join('');
    
    // Add click events
    container.querySelectorAll('.article-card').forEach(card => {
        card.addEventListener('click', function() {
            const articleId = this.dataset.id;
            window.location.href = `article-detail.html?id=${articleId}`;
        });
    });
}

// Create Article Card HTML
function createArticleCard(article) {
    return `
        <div class="article-card" data-id="${article.id || article._id}">
            <div class="article-image">
                ${article.image ? 
                    `<img src="${article.image}" alt="${article.title}">` : 
                    `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
                        <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1h12z"/>
                    </svg>`
                }
            </div>
            <div class="article-content">
                <h3 class="article-title">${article.title}</h3>
                <p class="article-description">${blogAdmin.truncateText(article.description || article.content || '', 100)}</p>
                <div class="article-author">
                    <div class="author-avatar">
                        ${article.author?.avatar ? 
                            `<img src="${article.author.avatar}" alt="${article.author.name}">` : 
                            `<i class="bi bi-person-fill"></i>`
                        }
                    </div>
                    <span class="author-name">${article.author?.name || article.author || 'Unknown Author'}</span>
                </div>
            </div>
        </div>
    `;
}

// Initialize Dashboard
loadDashboard();
