// Home page functionality
let currentState = {
    hot: { offset: 0, hasMore: true },
    banchay: { offset: 0, hasMore: true },
    moive: { offset: 0, hasMore: true },
    all: { offset: 0, hasMore: true }
};

const ITEMS_PER_LOAD = 8;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadInitialProducts();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Filter buttons
    document.querySelectorAll('input[name="typeFilter"]').forEach(radio => {
        radio.addEventListener('change', handleFilterChange);
    });

    // Sort dropdown
    document.getElementById('sortSelect').addEventListener('change', handleSortChange);
}

// Load initial products for each section
async function loadInitialProducts() {
    showLoading();
    try {
        await Promise.all([
            loadSectionProducts('hot'),
            loadSectionProducts('banchay'),
            loadSectionProducts('moive')
        ]);
    } catch (error) {
        console.error('Error loading initial products:', error);
        showError('Không thể tải sản phẩm. Vui lòng thử lại sau.');
    } finally {
        hideLoading();
    }
}

// Load products for a specific section
async function loadSectionProducts(type, append = false) {
    try {
        const params = {
            type: type,
            limit: ITEMS_PER_LOAD,
            offset: append ? currentState[type].offset : 0,
            sort: 'created_at:desc'
        };

        const response = await productAPI.getProducts(params);
        
        if (!append) {
            currentState[type].offset = 0;
        }
        
        const container = document.getElementById(`${type}Products`);
        const loadMoreBtn = document.getElementById(`${type}LoadMore`);
        
        if (!append) {
            container.innerHTML = '';
        }
        
        response.items.forEach(product => {
            container.appendChild(createProductCard(product));
        });
        
        currentState[type].offset += response.items.length;
        currentState[type].hasMore = response.hasNext;
        
        // Show/hide load more button
        if (currentState[type].hasMore && response.items.length > 0) {
            loadMoreBtn.style.display = 'block';
        } else {
            loadMoreBtn.style.display = 'none';
        }
        
    } catch (error) {
        console.error(`Error loading ${type} products:`, error);
        showError(`Không thể tải sản phẩm ${type}`);
    }
}

// Create product card HTML
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'col-12 col-sm-6 col-md-4 col-lg-3 mb-4';
    
    const thumbnail = product.thumbnail || 'https://via.placeholder.com/300x250?text=No+Image';
    const badgeClass = utils.getTypeBadgeClass(product.type);
    
    card.innerHTML = `
        <div class="card product-card h-100">
            <div class="position-relative">
                <img src="${thumbnail}" class="card-img-top" alt="${product.name}" loading="lazy">
                <span class="badge ${badgeClass} type-badge">${getTypeLabel(product.type)}</span>
            </div>
            <div class="card-body">
                <h5 class="card-title">${product.name}</h5>
                <p class="price">${utils.formatPrice(product.price)}</p>
                <a href="product.html?id=${product.id}" class="btn btn-primary btn-detail">
                    <i class="bi bi-eye"></i> Xem chi tiết
                </a>
            </div>
        </div>
    `;
    
    return card;
}

// Get type label in Vietnamese
function getTypeLabel(type) {
    const labels = {
        'hot': 'Hot',
        'banchay': 'Bán chạy',
        'moive': 'Mới về'
    };
    return labels[type] || type;
}

// Handle filter change
function handleFilterChange(e) {
    const selectedType = e.target.value;
    
    if (selectedType === '') {
        // Show all sections
        showAllSections();
        hideAllSection();
    } else {
        // Show filtered results
        hideAllSections();
        showAllSection();
        loadFilteredProducts(selectedType);
    }
}

// Handle sort change
function handleSortChange(e) {
    const sortValue = e.target.value;
    const selectedType = document.querySelector('input[name="typeFilter"]:checked').value;
    
    if (selectedType === '') {
        // Reload all sections with new sort
        loadInitialProductsWithSort(sortValue);
    } else {
        // Reload filtered results with new sort
        loadFilteredProducts(selectedType, sortValue);
    }
}

// Load initial products with specific sort
async function loadInitialProductsWithSort(sort) {
    showLoading();
    try {
        await Promise.all([
            loadSectionProductsWithSort('hot', sort),
            loadSectionProductsWithSort('banchay', sort),
            loadSectionProductsWithSort('moive', sort)
        ]);
    } catch (error) {
        console.error('Error loading sorted products:', error);
        showError('Không thể tải sản phẩm');
    } finally {
        hideLoading();
    }
}

// Load section products with specific sort
async function loadSectionProductsWithSort(type, sort) {
    try {
        const params = {
            type: type,
            limit: ITEMS_PER_LOAD,
            offset: 0,
            sort: sort
        };

        const response = await productAPI.getProducts(params);
        
        currentState[type].offset = response.items.length;
        currentState[type].hasMore = response.hasNext;
        
        const container = document.getElementById(`${type}Products`);
        container.innerHTML = '';
        
        response.items.forEach(product => {
            container.appendChild(createProductCard(product));
        });
        
        const loadMoreBtn = document.getElementById(`${type}LoadMore`);
        loadMoreBtn.style.display = currentState[type].hasMore ? 'block' : 'none';
        
    } catch (error) {
        console.error(`Error loading ${type} products with sort:`, error);
    }
}

// Load filtered products
async function loadFilteredProducts(type, sort = null) {
    showLoading();
    try {
        const sortValue = sort || document.getElementById('sortSelect').value;
        const params = {
            type: type,
            limit: ITEMS_PER_LOAD,
            offset: 0,
            sort: sortValue
        };

        const response = await productAPI.getProducts(params);
        
        currentState.all.offset = response.items.length;
        currentState.all.hasMore = response.hasNext;
        
        const container = document.getElementById('allProducts');
        const titleElement = document.getElementById('allSectionTitle');
        const countElement = document.getElementById('totalCount');
        
        container.innerHTML = '';
        titleElement.textContent = `Sản phẩm ${getTypeLabel(type)}`;
        countElement.textContent = `${response.total} sản phẩm`;
        
        response.items.forEach(product => {
            container.appendChild(createProductCard(product));
        });
        
        const loadMoreBtn = document.getElementById('allLoadMore');
        loadMoreBtn.style.display = currentState.all.hasMore ? 'block' : 'none';
        
    } catch (error) {
        console.error('Error loading filtered products:', error);
        showError('Không thể tải sản phẩm');
    } finally {
        hideLoading();
    }
}

// Perform search
async function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.trim();
    if (!searchTerm) return;
    
    hideAllSections();
    showAllSection();
    
    // Reset filter to "all"
    document.getElementById('all').checked = true;
    
    showLoading();
    try {
        const sortValue = document.getElementById('sortSelect').value;
        const params = {
            search: searchTerm,
            limit: ITEMS_PER_LOAD,
            offset: 0,
            sort: sortValue
        };

        const response = await productAPI.getProducts(params);
        
        currentState.all.offset = response.items.length;
        currentState.all.hasMore = response.hasNext;
        
        const container = document.getElementById('allProducts');
        const titleElement = document.getElementById('allSectionTitle');
        const countElement = document.getElementById('totalCount');
        
        container.innerHTML = '';
        titleElement.textContent = `Kết quả tìm kiếm: "${searchTerm}"`;
        countElement.textContent = `${response.total} sản phẩm`;
        
        if (response.items.length === 0) {
            container.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="bi bi-search fs-1 text-muted"></i>
                    <h4 class="mt-3">Không tìm thấy sản phẩm</h4>
                    <p class="text-muted">Thử tìm kiếm với từ khóa khác</p>
                </div>
            `;
        } else {
            response.items.forEach(product => {
                container.appendChild(createProductCard(product));
            });
        }
        
        const loadMoreBtn = document.getElementById('allLoadMore');
        loadMoreBtn.style.display = currentState.all.hasMore ? 'block' : 'none';
        
    } catch (error) {
        console.error('Error searching products:', error);
        showError('Không thể tìm kiếm sản phẩm');
    } finally {
        hideLoading();
    }
}

// Load more products
async function loadMore(section) {
    if (section === 'all') {
        await loadMoreFiltered();
    } else {
        await loadSectionProducts(section, true);
    }
}

// Load more filtered products
async function loadMoreFiltered() {
    const selectedType = document.querySelector('input[name="typeFilter"]:checked').value;
    const searchTerm = document.getElementById('searchInput').value.trim();
    const sortValue = document.getElementById('sortSelect').value;
    
    try {
        const params = {
            limit: ITEMS_PER_LOAD,
            offset: currentState.all.offset,
            sort: sortValue
        };
        
        if (selectedType) params.type = selectedType;
        if (searchTerm) params.search = searchTerm;

        const response = await productAPI.getProducts(params);
        
        const container = document.getElementById('allProducts');
        response.items.forEach(product => {
            container.appendChild(createProductCard(product));
        });
        
        currentState.all.offset += response.items.length;
        currentState.all.hasMore = response.hasNext;
        
        const loadMoreBtn = document.getElementById('allLoadMore');
        loadMoreBtn.style.display = currentState.all.hasMore ? 'block' : 'none';
        
    } catch (error) {
        console.error('Error loading more products:', error);
        showError('Không thể tải thêm sản phẩm');
    }
}

// UI helper functions
function showAllSections() {
    document.getElementById('hotSection').style.display = 'block';
    document.getElementById('banchaySection').style.display = 'block';
    document.getElementById('moiveSection').style.display = 'block';
}

function hideAllSections() {
    document.getElementById('hotSection').style.display = 'none';
    document.getElementById('banchaySection').style.display = 'none';
    document.getElementById('moiveSection').style.display = 'none';
}

function showAllSection() {
    document.getElementById('allSection').style.display = 'block';
}

function hideAllSection() {
    document.getElementById('allSection').style.display = 'none';
}

function showLoading() {
    document.getElementById('loadingSpinner').style.display = 'block';
}

function hideLoading() {
    document.getElementById('loadingSpinner').style.display = 'none';
}

function showError(message) {
    // Create toast notification
    const toast = document.createElement('div');
    toast.className = 'toast align-items-center text-white bg-danger border-0 position-fixed top-0 end-0 m-3';
    toast.style.zIndex = '9999';
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">${message}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    document.body.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    toast.addEventListener('hidden.bs.toast', () => {
        document.body.removeChild(toast);
    });
}
