// Product detail page functionality
let currentProduct = null;

document.addEventListener('DOMContentLoaded', function() {
    const productId = new URLSearchParams(window.location.search).get('id');
    if (productId) {
        loadProductDetail(productId);
    } else {
        showError();
    }
});

async function loadProductDetail(productId) {
    try {
        showLoading();
        const product = await productAPI.getProduct(productId);
        currentProduct = product;
        displayProduct(product);
        loadRelatedProducts(product.type, product.id);
        document.title = `${product.name} - TechShop`;
    } catch (error) {
        console.error('Error loading product:', error);
        showError();
    } finally {
        hideLoading();
    }
}

function displayProduct(product) {
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productPrice').textContent = utils.formatPrice(product.price);
    document.getElementById('productDescription').innerHTML = product.description || 'Chưa có mô tả chi tiết.';
    document.getElementById('productCreated').textContent = utils.formatDate(product.createdAt);
    document.getElementById('productUpdated').textContent = utils.formatDate(product.updatedAt);
    
    const typeBadge = document.getElementById('productTypeBadge');
    typeBadge.textContent = getTypeLabel(product.type);
    typeBadge.className = `badge fs-6 ${utils.getTypeBadgeClass(product.type)}`;
    
    setupImageCarousel(product.images);
    document.getElementById('productContent').style.display = 'block';
}

function setupImageCarousel(images) {
    const carouselInner = document.getElementById('carouselImages');
    const thumbnailContainer = document.getElementById('thumbnailImages');
    
    carouselInner.innerHTML = '';
    thumbnailContainer.innerHTML = '';
    
    if (!images || images.length === 0) {
        carouselInner.innerHTML = `
            <div class="carousel-item active">
                <img src="https://via.placeholder.com/600x400?text=No+Image" class="d-block w-100" alt="No image">
            </div>
        `;
        return;
    }
    
    images.forEach((imageUrl, index) => {
        const carouselItem = document.createElement('div');
        carouselItem.className = `carousel-item ${index === 0 ? 'active' : ''}`;
        carouselItem.innerHTML = `<img src="${imageUrl}" class="d-block w-100" alt="${currentProduct.name}">`;
        carouselInner.appendChild(carouselItem);
        
        const thumbnailCol = document.createElement('div');
        thumbnailCol.className = 'col-3 mb-2';
        thumbnailCol.innerHTML = `
            <img src="${imageUrl}" class="thumbnail-img w-100 ${index === 0 ? 'active' : ''}" 
                 onclick="goToSlide(${index})">
        `;
        thumbnailContainer.appendChild(thumbnailCol);
    });
}

function goToSlide(index) {
    const carousel = bootstrap.Carousel.getInstance(document.getElementById('productCarousel'));
    carousel.to(index);
}

async function loadRelatedProducts(productType, excludeId) {
    try {
        const response = await productAPI.getProducts({ type: productType, limit: 4 });
        const relatedProducts = response.items.filter(p => p.id !== excludeId).slice(0, 4);
        displayRelatedProducts(relatedProducts);
    } catch (error) {
        console.error('Error loading related products:', error);
    }
}

function displayRelatedProducts(products) {
    const container = document.getElementById('relatedProducts');
    container.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'col-12 col-sm-6 col-lg-3 mb-3';
        card.innerHTML = `
            <div class="card h-100">
                <img src="${product.thumbnail || 'https://via.placeholder.com/200x150'}" class="card-img-top" alt="${product.name}">
                <div class="card-body">
                    <h6 class="card-title">${product.name}</h6>
                    <p class="text-primary fw-bold">${utils.formatPrice(product.price)}</p>
                    <a href="product.html?id=${product.id}" class="btn btn-sm btn-outline-primary">Xem chi tiết</a>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function getTypeLabel(type) {
    const labels = { 'hot': 'Hot', 'banchay': 'Bán chạy', 'moive': 'Mới về' };
    return labels[type] || type;
}

function updateBreadcrumb(productName) {
    document.getElementById('breadcrumbProduct').textContent = productName;
}

function goBack() {
    window.history.back();
}

function shareProduct() {
    document.getElementById('shareUrl').value = window.location.href;
    new bootstrap.Modal(document.getElementById('shareModal')).show();
}

function copyToClipboard() {
    const shareUrl = document.getElementById('shareUrl');
    shareUrl.select();
    document.execCommand('copy');
}

function showLoading() {
    document.getElementById('loadingSpinner').style.display = 'block';
}

function hideLoading() {
    document.getElementById('loadingSpinner').style.display = 'none';
}

function showError() {
    document.getElementById('loadingSpinner').style.display = 'none';
    document.getElementById('errorState').style.display = 'block';
}
