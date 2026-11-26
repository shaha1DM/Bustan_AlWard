let selectedItems = [];

function toggleBasket() {
    const panel = document.getElementById("basketPanel");
    const overlay = document.getElementById("basketOverlay");
    if (!panel || !overlay) return;
    panel.classList.toggle("open");
    overlay.classList.toggle("open");
}

function updateBasketUI() {
    const countSpan = document.getElementById("itemCount");
    const listDiv = document.getElementById("basketList");
    const totalStrong = document.getElementById("basketTotal");

    if (countSpan) {
        countSpan.textContent = selectedItems.length;
    }

    if (!listDiv || !totalStrong) return;

    if (selectedItems.length === 0) {
        listDiv.innerHTML = '<p class="empty-note">لا توجد منتجات مختارة حالياً.</p>';
        totalStrong.textContent = "0 ر.س";
        return;
    }

    let total = 0;
    listDiv.innerHTML = "";

    selectedItems.forEach((item, index) => {
        total += item.price;
        const row = document.createElement("div");
        row.className = "basket-row";
        row.innerHTML = `
            <div class="basket-details">
                <span class="basket-title">${item.title}</span>
                <span class="basket-price">${item.price} ر.س</span>
            </div>
            <button type="button" class="delete-item-btn" onclick="deleteProduct(${index})">حذف</button>
        `;
        listDiv.appendChild(row);
    });

    totalStrong.textContent = total + " ر.س";
}

function selectProduct(title, price) {
    selectedItems.push({ title: title, price: Number(price) });
    updateBasketUI();
    const panel = document.getElementById("basketPanel");
    const overlay = document.getElementById("basketOverlay");
    if (panel && overlay) {
        panel.classList.add("open");
        overlay.classList.add("open");
    }
}

function deleteProduct(index) {
    selectedItems.splice(index, 1);
    updateBasketUI();
}

function confirmSelection() {
    if (selectedItems.length === 0) {
        alert("قائمة المختارات فارغة.");
        return;
    }
    const total = selectedItems.reduce((sum, item) => sum + item.price, 0);
    alert("تم تأكيد طلبك (" + selectedItems.length + " منتجات) بإجمالي " + total + " ر.س.");
    selectedItems = [];
    updateBasketUI();
    toggleBasket();
}

function displayCareTip() {
    const careBox = document.getElementById("careMessage");
    if (careBox) {
        careBox.textContent = "🌱 إرشاد اليوم: تفقد رطوبة التربة قبل الري، وضع النباتات الداخلية قرب إضاءة طبيعية غير مباشرة.";
    }
}

const inquiryForm = document.getElementById("inquiryForm");
if (inquiryForm) {
    inquiryForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const visitorName = document.getElementById("fullName").value;
        const statusText = document.getElementById("statusText");
        statusText.textContent = "شكراً لك يا " + visitorName + "، تم استلام رسالتك بنجاح.";
        inquiryForm.reset();
    });
}