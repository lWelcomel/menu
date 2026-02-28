// 1. مصفوفة بيانات المنيو
const menuData = [
    { id: 1, name: "برجر دبل", price: 2500, category: "burger", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=200" },
    { id: 2, name: "بيتزا خضار", price: 3000, category: "pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200" },
    { id: 3, name: "عصير برتقال", price: 800, category: "drinks", img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=200" },
    { id: 4, name: "بطاطس مقلي", price: 700, category: "burger", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200" },
    { id: 5, name: "شكن فرايز", price: 3500, category: "burger", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200" },
    { id: 6, name: "بطاطس حار", price: 800, category: "burger", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200" },
    { id: 7, name: "شاورما", price: 600, category: "burger", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200" },
    { id: 8, name: "شاورما عربي", price: 1500, category: "burger", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200" },
    { id: 9, name: "شاورما صاروخ", price: 2000, category: "burger", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200" },
    { id: 10, name: "مشاوي طاووط", price: 2500, category: "burger", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200" },
    { id: 11, name: "مشاوي عربي", price: 3000, category: "burger", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200" },
    { id: 12, name: "مشاوي حارق", price: 4000, category: "burger", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200" },
    { id: 13, name: "بروست", price: 3200, category: "burger", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200" },
    { id: 14, name: "بروست حراق", price: 3300, category: "burger", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200" },
    { id: 15, name: "بروست مقطع", price: 3500, category: "burger", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200" },
];

let cart = [];

// 2. وظيفة بناء المنيو في الصفحة
function displayMenu(items) {
    const container = document.getElementById('menu-container');
    container.innerHTML = ""; 

    items.forEach(item => {
        const itemHtml = `
            <div class="item-card menu-item">
                <img src="${item.img}" alt="${item.name}">
                <h4>${item.name}</h4>
                <span class="price">${item.price} ريال</span>
                <button onclick="addToCart('${item.name}', ${item.price})">إضافة +</button>
            </div>
        `;
        container.innerHTML += itemHtml;
    });
}

// 3. وظيفة الفلترة (الأقسام)
function filterMenu(category, button) {
    document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    if (category === 'all') {
        displayMenu(menuData);
    } else {
        const filteredItems = menuData.filter(item => item.category === category);
        displayMenu(filteredItems);
    }
}

// 4. إدارة السلة (إضافة / تنقيص)
function addToCart(name, price) {
    let item = cart.find(i => i.name === name);
    if (item) { item.qty += 1; } 
    else { cart.push({ name: name, price: price, qty: 1 }); }
    renderCart();
}

function decreaseQty(index) {
    if (cart[index].qty > 1) {
        cart[index].qty -= 1;
    } else {
        cart.splice(index, 1);
    }
    renderCart();
}

// 5. وظيفة فتح وإغلاق السلة (Bottom Sheet)
function toggleCart() {
    const sheet = document.getElementById('cart-sheet');
    const overlay = document.getElementById('overlay');
    
    if (sheet.classList.contains('active')) {
        sheet.classList.remove('active');
        overlay.style.display = 'none';
    } else {
        sheet.classList.add('active');
        overlay.style.display = 'block';
    }
}

// 6. تحديث عرض السلة والزر العائم
function renderCart() {
    const list = document.getElementById('selected-items-list');
    const totalEl = document.getElementById('total-amount');
    const floatingBar = document.getElementById('cart-floating');
    const floatingTotal = document.getElementById('floating-total');
    
    list.innerHTML = '';
    let total = 0;

    // إظهار أو إخفاء الزر العائم بناءً على وجود أصناف
    if (cart.length > 0) {
        floatingBar.style.display = 'flex';
    } else {
        floatingBar.style.display = 'none';
        // إغلاق السلة تلقائياً إذا أصبحت فارغة وهي مفتوحة
        if (document.getElementById('cart-sheet').classList.contains('active')) toggleCart();
    }

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;

        list.innerHTML += `
            <div class="cart-item-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; background: #fff; padding: 10px; border-radius: 10px; border-bottom: 1px solid #f0f0f0;">
                <div style="flex: 1;">
                    <span style="font-weight: bold; font-size: 14px; display: block;">${item.name}</span>
                    <span style="font-size: 12px; color: #27ae60;">${item.price} </span>
                </div>
                
                <div style="display: flex; align-items: center; gap: 10px;">
                    <button onclick="decreaseQty(${index})" style="background: #eee; border: none; width: 30px; height: 30px; border-radius: 50%; cursor: pointer; font-weight: bold;">-</button>
                    <span style="font-weight: bold; min-width: 20px; text-align: center;">${item.qty}</span>
                    <button onclick="addToCart('${item.name}', ${item.price})" style="background: #27ae60; color: white; border: none; width: 30px; height: 30px; border-radius: 50%; cursor: pointer;">+</button>
                </div>
                <div style="margin-right: 15px; font-weight: bold; min-width: 60px; text-align: left;">
                    ${itemTotal}
                </div>
            </div>
        `;
    });

    totalEl.innerText = total.toLocaleString();
    floatingTotal.innerText = "الإجمالي: " + total.toLocaleString() + "";
}

// 7. إرسال الطلب
function sendOrder() {
    if (cart.length === 0) return;
    
    let text = "🍱 *طلب جديد من الطاولة* 🍱\n\n";
    cart.forEach(item => {
        text += `• ${item.name} | العدد: (${item.qty}) | السعر: ${item.price * item.qty} ريال\n`;
    });
    text += `\n💰 *الإجمالي النهائي: ${document.getElementById('total-amount').innerText} ريال*`;
    
    const phone = "9677XXXXXXXX"; // رقم واتساب المطعم
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`);
}

// تشغيل عند التحميل
window.onload = () => {
    displayMenu(menuData);
};