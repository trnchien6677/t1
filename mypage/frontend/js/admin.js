// Admin page functionality
let currentProducts = [];
let currentEditingProduct = null;

document.addEventListener('DOMContentLoaded', function() {
    const token = authAPI.getToken();
    if (token && !authAPI.isTokenExpired(token)) {
        showAdminPanel();
        loadDashboard();
    } else {
        showLoginForm();
    }
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('addProductBtn').addEventListener('click', showAddProductModal);
    document.getElementById('productForm').addEventListener('submit', handleProductSubmit);
}

async function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    try {
        await authAPI.login(username, password);
        showAdminPanel();
        loadDashboard();
        showSuccess('Đăng nhập thành công!');
    } catch (error) {
        showError('Tên đăng nhập hoặc mật khẩu không đúng');
    }
}

function handleLogout() {
    authAPI.logout();
    showLoginForm();
}

function showLoginForm() {
    document.getElementById('loginSection').style.display = 'block';
    document.getElementById('adminPanel').style.display = 'none';
}

function showAdminPanel() {
    document.getElementById('loginSection').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
}

async function loadDashboard() {
    await loadProducts();
    await loadStatistics();
}

async function loadProducts() {
    try {
        const response = await productAPI.getProducts({ limit: 100 });
        currentProducts = response.items;
        displayProducts(currentProducts);
    } catch (error) {
        showError('Không thể tải danh sách sản phẩm');
    }
}

function displayProducts(products) {
    const tbody = document.getElementById('productsTableBody');
    tbody.innerHTML = '';
    
    products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${product.thumbnail || 'https://via.placeholder.com/50x50'}" style="width: 50px; height: 50px; object-fit: cover;"></td>
            <td>${product.name}</td>
            <td><span class="badge ${utils.getTypeBadgeClass(product.type)}">${getTypeLabel(product.type)}</span></td>
            <td>${utils.formatPrice(product.price)}</td>
            <td>${utils.formatDate(product.createdAt)}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1" onclick="editProduct(${product.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteProduct(${product.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function loadStatistics() {
    try {
        const response = await productAPI.getProducts({ limit: 1000 });
        const products = response.items;
        
        document.getElementById('totalProducts').textContent = products.length;
        document.getElementById('hotProducts').textContent = products.filter(p => p.type === 'hot').length;
        document.getElementById('banchayProducts').textContent = products.filter(p => p.type === 'banchay').length;
        document.getElementById('moiveProducts').textContent = products.filter(p => p.type === 'moive').length;
    } catch (error) {
        console.error('Error loading statistics:', error);
    }
}

function showAddProductModal() {
    currentEditingProduct = null;
    resetProductForm();
    document.getElementById('productModalTitle').textContent = 'Thêm sản phẩm mới';
    new bootstrap.Modal(document.getElementById('productModal')).show();
}

async function editProduct(productId) {
    try {
        const product = await productAPI.getProduct(productId);
        currentEditingProduct = product;
        
        document.getElementById('productName').value = product.name;
        document.getElementById('productType').value = product.type;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productDescription').value = product.description || '';
        
        document.getElementById('productModalTitle').textContent = 'Chỉnh sửa sản phẩm';
        new bootstrap.Modal(document.getElementById('productModal')).show();
    } catch (error) {
        showError('Không thể tải thông tin sản phẩm');
    }
}

async function deleteProduct(productId) {
    const product = currentProducts.find(p => p.id === productId);
    document.getElementById('deleteProductName').textContent = product.name;
    document.getElementById('confirmDeleteBtn').onclick = async () => {
        try {
            await productAPI.deleteProduct(productId);
            bootstrap.Modal.getInstance(document.getElementById('deleteModal')).hide();
            await loadProducts();
            await loadStatistics();
            showSuccess('Xóa sản phẩm thành công!');
        } catch (error) {
            showError('Không thể xóa sản phẩm');
        }
    };
    new bootstrap.Modal(document.getElementById('deleteModal')).show();
}

async function handleProductSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append('name', document.getElementById('productName').value);
    formData.append('type', document.getElementById('productType').value);
    formData.append('price', document.getElementById('productPrice').value);
    formData.append('description', document.getElementById('productDescription').value);
    
    const imageFiles = document.getElementById('productImages').files;
    for (let i = 0; i < imageFiles.length; i++) {
        formData.append('images', imageFiles[i]);
    }
    
    try {
        if (currentEditingProduct) {
            await productAPI.updateProduct(currentEditingProduct.id, formData);
            showSuccess('Cập nhật sản phẩm thành công!');
        } else {
            await productAPI.createProduct(formData);
            showSuccess('Thêm sản phẩm thành công!');
        }
        
        bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
        await loadProducts();
        await loadStatistics();
    } catch (error) {
        showError('Không thể lưu sản phẩm');
    }
}

function resetProductForm() {
    document.getElementById('productForm').reset();
}

function getTypeLabel(type) {
    const labels = { 'hot': 'Hot', 'banchay': 'Bán chạy', 'moive': 'Mới về' };
    return labels[type] || type;
}

function showSuccess(message) {
    const toast = document.createElement('div');
    toast.className = 'toast align-items-center text-white bg-success border-0 position-fixed top-0 end-0 m-3';
    toast.innerHTML = `<div class="toast-body">${message}</div>`;
    document.body.appendChild(toast);
    new bootstrap.Toast(toast).show();
}

function showError(message) {
    const toast = document.createElement('div');
    toast.className = 'toast align-items-center text-white bg-danger border-0 position-fixed top-0 end-0 m-3';
    toast.innerHTML = `<div class="toast-body">${message}</div>`;
    document.body.appendChild(toast);
    new bootstrap.Toast(toast).show();
}
