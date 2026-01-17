const products = [
            { id: 1, cat: 'rolls', name: "Филадельфия", price: 690, img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80" },
            { id: 2, cat: 'rolls', name: "Дракон Темпура", price: 750, img: "https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=500&q=80" },
            { id: 3, cat: 'rolls', name: "Калифорния Краб", price: 580, img: "https://images.unsplash.com/photo-1559466273-d95e72debaf8?w=500&q=80" },
            { id: 4, cat: 'sets', name: "Сет 'Самурай'", price: 2400, img: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=500&q=80" },
            { id: 5, cat: 'rolls', name: "Опаленный Лосось", price: 820, img: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=500&q=80" },
            { id: 6, cat: 'rolls', name: "Черный Трюфель", price: 950, img: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500&q=80" },
            { id: 7, cat: 'sets', name: "Нигири Сет", price: 1800, img: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=500&q=80" },
            { id: 8, cat: 'drinks', name: "Лимонад Юдзу", price: 350, img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&q=80" },
        ];

        let cart = [];

        function renderProducts(filter = 'all') {
            const grid = document.getElementById('product-grid');
            const filtered = filter === 'all' ? products : products.filter(p => p.cat === filter);
            
            grid.innerHTML = filtered.map(p => `
                <div class="sushi-card bg-[#111] rounded-3xl overflow-hidden flex flex-col">
                    <div class="relative overflow-hidden group">
                        <img src="${p.img}" alt="${p.name}" class="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110">
                        <div class="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase tracking-widest">
                            ${p.cat}
                        </div>
                    </div>
                    <div class="p-6 flex-grow flex flex-col justify-between">
                        <div>
                            <h3 class="font-unbounded text-lg mb-2 uppercase">${p.name}</h3>
                            <p class="text-gray-500 text-sm mb-4">Премиум состав, 8 кусочков, соус васаби-майо.</p>
                        </div>
                        <div class="flex justify-between items-center mt-4">
                            <span class="text-xl font-bold">${p.price} ₽</span>
                            <button onclick="addToCart(${p.id})" class="bg-orange-600 hover:bg-orange-500 text-white p-3 rounded-2xl transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function filterMenu(cat) {
            renderProducts(cat);
            // Плавный скролл к началу меню
            window.scrollTo({ top: 400, behavior: 'smooth' });
        }

        function addToCart(id) {
            const product = products.find(p => p.id === id);
            cart.push(product);
            updateCart();
        }

        function updateCart() {
            const cartList = document.getElementById('cart-items');
            document.getElementById('cart-count').innerText = cart.length;
            
            cartList.innerHTML = cart.map((item, index) => `
                <div class="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <img src="${item.img}" class="w-16 h-16 rounded-xl object-cover">
                    <div class="flex-grow">
                        <h4 class="font-bold text-sm uppercase">${item.name}</h4>
                        <span class="text-orange-500 font-bold">${item.price} ₽</span>
                    </div>
                    <button onclick="removeFromCart(${index})" class="text-gray-500 hover:text-white transition">✕</button>
                </div>
            `).join('');

            const total = cart.reduce((sum, item) => sum + item.price, 0);
            document.getElementById('cart-total').innerText = `${total} ₽`;
        }

        function removeFromCart(index) {
            cart.splice(index, 1);
            updateCart();
        }

        function toggleCart() {
            document.getElementById('cart-modal').classList.toggle('hidden');
        }

        function checkout() {
            if (cart.length === 0) return alert("Выберите что-нибудь вкусное!");
            alert("Заказ принят! Время доставки: 45 минут.");
            cart = [];
            updateCart();
            toggleCart();
        }

        renderProducts();