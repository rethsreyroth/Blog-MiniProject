// Categories JavaScript

let categories = [];
let editingCategoryId = null;

// Load Categories
async function loadCategories() {
    const tbody = document.getElementById('categoriesTable');
    
    try {
        const response = await blogAdmin.apiRequest('/categories');
        
        if (response && response.categories && response.categories.length > 0) {
            categories = response.categories;
            renderCategories(categories);
        } else {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center">No categories found</td>
                </tr>
            `;
        }
    } catch (error) {
        console.error('Error loading categories:', error);
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger">Failed to load categories</td>
            </tr>
        `;
    }
}

// Render Categories
function renderCategories(categoriesToRender) {
    const tbody = document.getElementById('categoriesTable');
    
    tbody.innerHTML = categoriesToRender.map(category => `
        <tr>
            <td>
                <span class="badge" style="background-color: ${category.color || '#3b82f6'}">
                    ${category.name}
                </span>
            </td>
            <td>${category.slug || '-'}</td>
            <td>${category.description || '-'}</td>
            <td>${category.articleCount || 0}</td>
            <td>${blogAdmin.formatDate(category.createdAt)}</td>
            <td>
                <button class="btn btn-sm btn-secondary me-2" onclick="editCategory('${category.id || category._id}')">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteCategory('${category.id || category._id}')">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Search Categories
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        const filtered = categories.filter(category => 
            category.name.toLowerCase().includes(searchTerm) ||
            (category.description && category.description.toLowerCase().includes(searchTerm))
        );
        
        renderCategories(filtered);
    });
}

// Open Modal for New Category
const categoryModal = document.getElementById('categoryModal');
if (categoryModal) {
    categoryModal.addEventListener('show.bs.modal', function() {
        if (!editingCategoryId) {
            document.getElementById('modalTitle').textContent = 'Add Category';
            document.getElementById('categoryForm').reset();
        }
    });
    
    categoryModal.addEventListener('hidden.bs.modal', function() {
        editingCategoryId = null;
        document.getElementById('categoryForm').reset();
    });
}

// Edit Category
window.editCategory = async function(categoryId) {
    editingCategoryId = categoryId;
    
    const category = categories.find(c => (c.id || c._id) === categoryId);
    if (!category) return;
    
    document.getElementById('modalTitle').textContent = 'Edit Category';
    document.getElementById('categoryId').value = categoryId;
    document.getElementById('categoryName').value = category.name;
    document.getElementById('categorySlug').value = category.slug || '';
    document.getElementById('categoryDescription').value = category.description || '';
    document.getElementById('categoryColor').value = category.color || '#3b82f6';
    
    const modal = new bootstrap.Modal(document.getElementById('categoryModal'));
    modal.show();
};

// Delete Category
window.deleteCategory = async function(categoryId) {
    if (!confirm('Are you sure you want to delete this category?')) {
        return;
    }
    
    try {
        await blogAdmin.apiRequest(`/categories/${categoryId}`, {
            method: 'DELETE'
        });
        
        alert('Category deleted successfully!');
        loadCategories();
    } catch (error) {
        console.error('Error deleting category:', error);
        alert('Failed to delete category');
    }
};

// Save Category
const saveCategoryBtn = document.getElementById('saveCategoryBtn');
if (saveCategoryBtn) {
    saveCategoryBtn.addEventListener('click', async function() {
        const name = document.getElementById('categoryName').value.trim();
        const slug = document.getElementById('categorySlug').value.trim();
        const description = document.getElementById('categoryDescription').value.trim();
        const color = document.getElementById('categoryColor').value;
        
        if (!name || !slug) {
            alert('Name and slug are required');
            return;
        }
        
        const categoryData = {
            name,
            slug,
            description,
            color
        };
        
        try {
            if (editingCategoryId) {
                // Update
                await blogAdmin.apiRequest(`/categories/${editingCategoryId}`, {
                    method: 'PUT',
                    body: JSON.stringify(categoryData)
                });
                alert('Category updated successfully!');
            } else {
                // Create
                await blogAdmin.apiRequest('/categories', {
                    method: 'POST',
                    body: JSON.stringify(categoryData)
                });
                alert('Category created successfully!');
            }
            
            // Close modal and reload
            const modal = bootstrap.Modal.getInstance(document.getElementById('categoryModal'));
            modal.hide();
            loadCategories();
        } catch (error) {
            console.error('Error saving category:', error);
            alert('Failed to save category');
        }
    });
}

// Auto-generate slug from name
const categoryName = document.getElementById('categoryName');
const categorySlug = document.getElementById('categorySlug');

if (categoryName && categorySlug) {
    categoryName.addEventListener('input', function() {
        if (!editingCategoryId) {
            const slug = this.value
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-+|-+$/g, '');
            categorySlug.value = slug;
        }
    });
}

// Initialize
loadCategories();
