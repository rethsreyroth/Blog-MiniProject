// Article Detail JavaScript

// Get Article ID from URL
const urlParams = new URLSearchParams(window.location.search);
const articleId = urlParams.get('id');

// Load Article
async function loadArticle() {
    const loadingSpinner = document.getElementById('loadingSpinner');
    const articleDetail = document.getElementById('articleDetail');
    
    if (!articleId) {
        blogAdmin.showError(loadingSpinner, 'Article ID not found');
        return;
    }
    
    try {
        const article = await blogAdmin.apiRequest(`/articles/${articleId}`);
        
        if (article) {
            renderArticle(article);
            loadingSpinner.style.display = 'none';
            articleDetail.style.display = 'block';
        } else {
            blogAdmin.showError(loadingSpinner, 'Article not found');
        }
    } catch (error) {
        console.error('Error loading article:', error);
        blogAdmin.showError(loadingSpinner, 'Failed to load article');
    }
}

// Render Article
function renderArticle(article) {
    // Set category badge
    const categoryBadge = document.getElementById('categoryBadge');
    if (article.category) {
        categoryBadge.textContent = article.category.name || article.category;
    }
    
    // Set date
    const articleDate = document.getElementById('articleDate');
    articleDate.textContent = blogAdmin.formatDate(article.createdAt);
    
    // Set title
    const articleTitle = document.getElementById('articleTitle');
    articleTitle.textContent = article.title;
    
    // Set author
    const articleAuthor = document.getElementById('articleAuthor');
    articleAuthor.textContent = article.author?.name || 'Unknown Author';
    
    // Set created date
    const articleCreatedAt = document.getElementById('articleCreatedAt');
    articleCreatedAt.textContent = `Published on ${blogAdmin.formatDate(article.createdAt)}`;
    
    // Set stats
    document.getElementById('articleViews').textContent = article.views || 0;
    document.getElementById('articleLikes').textContent = article.likes || 0;
    document.getElementById('articleComments').textContent = article.comments || 0;
    
    // Set image
    const imageContainer = document.getElementById('articleImageContainer');
    const articleImage = document.getElementById('articleImage');
    if (article.image) {
        articleImage.src = article.image;
        articleImage.alt = article.title;
        imageContainer.style.display = 'block';
    } else {
        imageContainer.style.display = 'none';
    }
    
    // Set content
    const articleBody = document.getElementById('articleBody');
    articleBody.innerHTML = article.content || article.description || '';
    
    // Set tags
    const articleTags = document.getElementById('articleTags');
    if (article.tags && article.tags.length > 0) {
        articleTags.innerHTML = article.tags.map(tag => 
            `<span class="badge">${tag}</span>`
        ).join('');
    } else {
        articleTags.innerHTML = '';
    }
}

// Edit Article
const editBtn = document.getElementById('editBtn');
if (editBtn) {
    editBtn.addEventListener('click', function() {
        window.location.href = `edit-article.html?id=${articleId}`;
    });
}

// Delete Article
const deleteBtn = document.getElementById('deleteBtn');
if (deleteBtn) {
    deleteBtn.addEventListener('click', async function() {
        if (!confirm('Are you sure you want to delete this article?')) {
            return;
        }
        
        try {
            const response = await blogAdmin.apiRequest(`/articles/${articleId}`, {
                method: 'DELETE'
            });
            
            if (response) {
                alert('Article deleted successfully!');
                window.location.href = 'my-articles.html';
            }
        } catch (error) {
            console.error('Error deleting article:', error);
            alert('Failed to delete article');
        }
    });
}

// Initialize
loadArticle();
