(function() {
    const STORAGE_KEY = 'tripPacking.items';
    const itemNameEl = document.getElementById('itemName');
    const itemCategoryEl = document.getElementById('itemCategory');
    const addBtn = document.getElementById('addBtn');
    const itemListEl = document.getElementById('itemList');
    const progressBar = document.getElementById('progressBar');

    function load() {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    }

    function save(items) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }

    function render() {
        const items = load();
        itemListEl.innerHTML = '';
        let packed = 0;

        items.forEach((it, i) => {
            const li = document.createElement('div');
            li.className = 'list-group-item';
            li.innerHTML = `
                <div>
                    <input type="checkbox" ${it.packed ? 'checked' : ''} data-index="${i}">
                    <span class="${it.packed ? 'item-packed' : ''}">${it.name} (${it.category})</span>
                </div>
                <button class="btn btn-sm btn-danger" data-del="${i}">Delete</button>
            `;
            itemListEl.appendChild(li);
            if (it.packed) packed++;
        });

        const percent = items.length ? Math.round((packed / items.length) * 100) : 0;
        progressBar.style.width = percent + '%';
        progressBar.textContent = percent + '%';
    }

    // Add Item
    addBtn.addEventListener('click', () => {
        const name = itemNameEl.value.trim();
        const category = itemCategoryEl.value;
        if (!name) return alert('Enter item name');
        const items = load();
        items.push({ name, category, packed: false });
        save(items);
        itemNameEl.value = '';
        render();
    });

    // Mark packed/unpacked
    itemListEl.addEventListener('change', (e) => {
        if (e.target.type === 'checkbox') {
            const items = load();
            const idx = e.target.dataset.index;
            items[idx].packed = e.target.checked;
            save(items);
            render();
        }
    });

    // Delete item
    itemListEl.addEventListener('click', (e) => {
        if (e.target.dataset.del !== undefined) {
            const items = load();
            items.splice(e.target.dataset.del, 1);
            save(items);
            render();
        }
    });

    render();
})();
