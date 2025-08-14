document.addEventListener('DOMContentLoaded', () => {
    // ==================================================================
    // DATA & STATE
    // ==================================================================
    const videoIds = ['0aeewxUzKjo', '6IyEG6aonLU', 'LCDm-Tr4P_k'];
    
    const products = [
        {
            id: 7,
            name: 'Tommy Hilfiger Evan Chronograph',
            price: 1800,
            originalPrice: 2500,
            gallery: [
                'MEN/IMG-20250813-WA0271.jpg',
                'MEN/IMG-20250813-WA0272.jpg',
                'MEN/IMG-20250813-WA0273.jpg',
                'MEN/IMG-20250813-WA0274.jpg'
            ],
            description: 'Functional yet fashionable, this Tommy Hilfiger Kane watch exudes effortless style. It features a stunning black multi-functional chronograph dial, stainless steel body, and a reliable Quartz movement, making it ideal for anyone who wants to look polished.',
            videoId: videoIds[0], // NOTE: Using a placeholder video as the system requires a YouTube ID.
            reviews: [
                { name: 'Aditya S.', location: 'Kanpur, UP', rating: 5, text: 'Amazing watch! Looks very premium and the chronograph works perfectly. Great deal.' },
                { name: 'Priya Sharma', location: 'Lucknow, UP', rating: 4, text: 'Very stylish and comfortable to wear. The black finish is superb.' }
            ]
        },
        { id: 1, name: 'Fossil Chronograph Red', price: 8995, originalPrice: 11995, gallery: ['https://storage.googleapis.com/maker-me/uploads/2024/08/13/46821360058b8f2d658c73659424e650.jpg', 'https://images.unsplash.com/photo-1542496658-60b96a0b6f74?q=80&w=2070&auto=format&fit=crop'], description: 'A bold statement with a stunning red dial and classic chronograph functionality. Perfect for those who want to stand out.', videoId: videoIds[0], reviews: [{ name: 'Rohan K.', location: 'Mumbai, MH', rating: 5, text: 'Absolutely stunning watch! Looks even better in person.' },{ name: 'Priya S.', location: 'Bangalore, KA', rating: 4, text: 'Great value for money. The red dial is very unique.' }] },
        { id: 2, name: 'Tissot Classic Blue Date', price: 15499, originalPrice: 19999, gallery: ['https://storage.googleapis.com/maker-me/uploads/2024/08/13/3740e695d7328904791e842845c225a6.jpg', 'https://images.unsplash.com/photo-1609581291468-7d8a49a584d4?q=80&w=1974&auto=format&fit=crop'], description: 'Swiss precision meets timeless design. Features a deep blue dial and a date window. Perfect for any occasion.', videoId: videoIds[1], reviews: [{ name: 'Amit P.', location: 'Delhi, DL', rating: 5, text: 'Pure class. My new favorite watch for formal events.' },{ name: 'Sunita M.', location: 'Pune, MH', rating: 5, text: 'Elegant and reliable. Tissot never disappoints.' }] },
        { id: 3, name: 'Seiko Coutura Chronograph', price: 24500, originalPrice: 29500, gallery: ['https://storage.googleapis.com/maker-me/uploads/2024/08/13/182512f4682c3f9157476566060c2307.jpg'], description: 'Advanced Japanese engineering with a sporty yet elegant look. Packed with features for the modern man.', videoId: videoIds[2], reviews: [{ name: 'Vikram R.', location: 'Chennai, TN', rating: 5, text: 'The build quality is exceptional. Feels very premium.' },] },
        { id: 4, name: 'Guess Blue & Rose Gold', price: 9995, originalPrice: 12495, gallery: ['https://storage.googleapis.com/maker-me/uploads/2024/08/13/343c52a5538d5e1f97305d0452d765b4.jpg'], description: 'A fashionable timepiece featuring a striking blue dial and warm rose gold accents.', videoId: videoIds[0], reviews: [{ name: 'Neha G.', location: 'Hyderabad, TS', rating: 4, text: 'Very stylish and gets a lot of compliments.' },] },
        { id: 5, name: 'Emporio Armani Diamond', price: 21995, originalPrice: 28995, gallery: ['https://storage.googleapis.com/maker-me/uploads/2024/08/13/f6f6d2e680a646c039f67a21f7587740.jpg'], description: 'Luxury and sophistication with genuine diamond markers.', videoId: videoIds[1], reviews: [{ name: 'Anjali V.', location: 'Kolkata, WB', rating: 5, text: 'Absolutely beautiful. A perfect gift.' }] },
        { id: 6, name: 'Michael Kors Chronograph', price: 13450, originalPrice: 17995, gallery: ['https://storage.googleapis.com/maker-me/uploads/2024/08/13/448e8e747285a37f5250462e0d37e6b0.jpg'], description: 'A bold, oversized chronograph from a leading fashion brand.', videoId: videoIds[2], reviews: [{ name: 'Sanjay B.', location: 'Ahmedabad, GJ', rating: 4, text: 'Great watch, very stylish and functional.' }] },
    ];
    let cart = [];
    let currentOrder = {};

    // ==================================================================
    // DOM ELEMENTS
    // ==================================================================
    const mainContent = document.getElementById('main-content');
    const productDetailView = document.getElementById('product-detail-view');
    const checkoutView = document.getElementById('checkout-view');
    const productGrid = document.getElementById('product-grid');
    const newArrivalsGrid = document.getElementById('new-arrivals-grid');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartBody = document.getElementById('cart-body');
    const cartFooter = document.getElementById('cart-footer');
    const cartCountEl = document.getElementById('cart-count');
    const subtotalPriceEl = document.getElementById('subtotal-price');
    const upsellSection = document.getElementById('upsell-section');
    const confirmationModal = document.getElementById('confirmation-modal');

    // ==================================================================
    // RENDER FUNCTIONS
    // ==================================================================
    function renderProducts() {
        if (!productGrid) return;
        productGrid.innerHTML = '';
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card bg-white rounded-xl shadow-md overflow-hidden group transform hover:-translate-y-1 transition-transform duration-300';
            productCard.dataset.id = product.id;
            productCard.innerHTML = `
                <div class="h-48 lg:h-64 overflow-hidden cursor-pointer bg-black">
                    <iframe src="https://www.youtube.com/embed/${product.videoId}?autoplay=1&mute=1&loop=1&playlist=${product.videoId}&controls=0&showinfo=0&iv_load_policy=3" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" loading="lazy" frameborder="0" allow="autoplay; encrypted-media"></iframe>
                </div>
                <div class="p-4 flex flex-col">
                    <h3 class="text-sm font-semibold text-gray-900 truncate cursor-pointer">${product.name}</h3>
                    <div class="flex items-baseline space-x-1 mt-1 cursor-pointer">
                        <p class="text-md font-bold text-gray-900">₹${product.price.toLocaleString('en-IN')}</p>
                        <p class="text-xs text-gray-500 line-through">₹${product.originalPrice.toLocaleString('en-IN')}</p>
                    </div>
                    <button data-id="${product.id}" class="add-to-cart-btn w-full mt-3 bg-yellow-400 text-black font-bold py-2 px-3 rounded-lg hover:bg-yellow-500 transition-colors text-sm">Add to Cart</button>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }

    function renderNewArrivals() {
        if (!newArrivalsGrid) return;
        newArrivalsGrid.innerHTML = '';
        const newProducts = products.slice(0, 4); // Use first 4 products as new arrivals
        newProducts.forEach(product => {
            const videoCard = document.createElement('div');
            videoCard.className = 'flex-shrink-0 w-1/2 sm:w-1/3 lg:w-1/4 p-2';
            videoCard.innerHTML = `
                <div class="text-center">
                    <div class="aspect-[9/16] rounded-xl overflow-hidden shadow-lg">
                        <iframe class="w-full h-full" src="https://www.youtube.com/embed/${product.videoId}?autoplay=1&mute=1&loop=1&playlist=${product.videoId}&controls=0&showinfo=0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
                    </div>
                    <a href="#" data-id="${product.id}" class="shop-this-watch-btn mt-4 inline-block bg-yellow-400 text-black font-semibold py-2 px-4 rounded-lg hover:bg-yellow-500 transition-colors text-sm">Shop This Watch</a>
                </div>
            `;
            newArrivalsGrid.appendChild(videoCard);
        });
    }

    function renderCart() {
        if (!cartBody || !cartFooter || !cartCountEl || !subtotalPriceEl) return;
        cartBody.innerHTML = '';
        if (cart.length === 0) {
            cartBody.innerHTML = '<p class="text-center text-gray-500">Your cart is empty.</p>';
            cartFooter.classList.add('hidden');
        } else {
            cartFooter.classList.remove('hidden');
            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'flex items-center space-x-4 mb-4';
                cartItem.innerHTML = `<img src="${item.gallery[0]}" alt="${item.name}" class="w-20 h-20 object-cover rounded-md"><div class="flex-grow"><p class="font-semibold">${item.name}</p><p class="text-sm text-gray-600">₹${item.price.toLocaleString('en-IN')}</p><div class="flex items-center mt-2"><button data-id="${item.id}" data-action="decrease" class="quantity-btn w-6 h-6 border rounded-full flex items-center justify-center">-</button><span class="px-3">${item.quantity}</span><button data-id="${item.id}" data-action="increase" class="quantity-btn w-6 h-6 border rounded-full flex items-center justify-center">+</button></div></div><button data-id="${item.id}" class="remove-item-btn text-red-500 hover:text-red-700 text-sm">Remove</button>`;
                cartBody.appendChild(cartItem);
            });
            renderUpsells();
        }
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartCountEl.textContent = totalItems;
        subtotalPriceEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    }

    function renderUpsells() {
        if (!upsellSection) return;
        const cartIds = cart.map(item => item.id);
        const upsellProducts = products.filter(p => !cartIds.includes(p.id)).slice(0, 2);
        if (upsellProducts.length > 0) {
            upsellSection.innerHTML = `<h4 class="font-semibold mb-2">You might also like...</h4>` + upsellProducts.map(p => `
                <div class="flex items-center justify-between mb-2 p-2 rounded-md hover:bg-gray-100">
                    <div class="flex items-center space-x-3">
                        <img src="${p.gallery[0]}" class="w-12 h-12 rounded-md object-cover">
                        <div>
                            <p class="text-sm font-semibold">${p.name}</p>
                            <p class="text-sm">₹${p.price.toLocaleString('en-IN')}</p>
                        </div>
                    </div>
                    <button data-id="${p.id}" class="add-to-cart-btn text-sm bg-gray-200 px-3 py-1 rounded-md hover:bg-gray-300">Add</button>
                </div>
            `).join('');
        } else {
            upsellSection.innerHTML = '';
        }
    }
    
    function renderDeliveryTimelineHTML() {
        const today = new Date();
        const shippedDate = new Date(today);
        shippedDate.setDate(today.getDate() + 1);
        const deliveryDate = new Date(today);
        deliveryDate.setDate(today.getDate() + 2);

        const formatDate = (date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        return `
            <div class="p-4 bg-gray-100 rounded-lg mb-6">
                <div class="flex justify-between items-center text-center">
                    <div class="flex-1"><div class="mx-auto w-8 h-8 bg-black text-white rounded-full flex items-center justify-center"><i class="fas fa-shopping-cart"></i></div><p class="mt-2 font-bold text-sm">${formatDate(today)}</p><p class="text-xs text-gray-500">Order Placed</p></div>
                    <div class="flex-1 h-px bg-gray-300"></div>
                    <div class="flex-1"><div class="mx-auto w-8 h-8 bg-black text-white rounded-full flex items-center justify-center"><i class="fas fa-truck"></i></div><p class="mt-2 font-bold text-sm">${formatDate(today)}-${formatDate(shippedDate)}</p><p class="text-xs text-gray-500">Order Shipped</p></div>
                    <div class="flex-1 h-px bg-gray-300"></div>
                    <div class="flex-1"><div class="mx-auto w-8 h-8 bg-black text-white rounded-full flex items-center justify-center"><i class="fas fa-box-open"></i></div><p class="mt-2 font-bold text-sm">${formatDate(deliveryDate)}</p><p class="text-xs text-gray-500">Estimated Delivery</p></div>
                </div>
            </div>
            <div class="grid grid-cols-3 gap-4 text-center">
                <div class="flex flex-col items-center"><svg class="w-8 h-8 text-gray-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg><span class="text-sm font-semibold">1 Year Machinery Warranty</span></div>
                <div class="flex flex-col items-center"><svg class="w-8 h-8 text-gray-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2h8a1 1 0 001-1zM3 11h10M16 16l4-4m0 0l-4-4m4 4H9"></path></svg><span class="text-sm font-semibold">Free Doorstep Delivery</span></div>
                <div class="flex flex-col items-center"><svg class="w-8 h-8 text-gray-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg><span class="text-sm font-semibold">Secure Payments</span></div>
            </div>
        `;
    }

    function showProductDetailView(productId) {
        const product = products.find(p => p.id === productId);
        if (!product || !mainContent || !productDetailView) return;
        
        const galleryThumbnails = product.gallery.map((imgSrc, index) => `<div class="gallery-thumb cursor-pointer border-2 ${index === 0 ? 'border-yellow-400' : 'border-transparent'} rounded-md p-1" data-type="image" data-src="${imgSrc}"><img src="${imgSrc}" class="w-full h-full object-cover rounded-sm"></div>`).join('');
        const videoThumbnail = `<div class="gallery-thumb cursor-pointer border-2 border-transparent rounded-md p-1 bg-gray-200 flex items-center justify-center" data-type="video" data-src="${product.videoId}"><i class="fas fa-play text-gray-600 text-2xl"></i></div>`;
        const reviewsHtml = product.reviews.map(review => {
            const stars = Array(5).fill(0).map((_, i) => `<i class="fas fa-star ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}"></i>`).join('');
            return `<div class="border-t py-4"><div class="flex items-center mb-2">${stars}<span class="ml-2 text-sm font-semibold">${review.name}</span><span class="ml-1 text-sm text-gray-500">from ${review.location}</span></div><p class="text-gray-600">${review.text}</p></div>`;
        }).join('');

        productDetailView.innerHTML = `
            <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <button id="back-to-shop" class="mb-8 text-gray-600 hover:text-gray-900">&larr; Back to Shop</button>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    <div><div id="pdp-main-media" class="w-full aspect-square rounded-lg shadow-lg overflow-hidden mb-4 bg-gray-200"><img src="${product.gallery[0]}" class="w-full h-full object-cover"></div><div class="grid grid-cols-5 gap-2">${galleryThumbnails}${videoThumbnail}</div></div>
                    <div>
                        <h2 class="text-4xl font-bold mb-2">${product.name}</h2>
                        <div class="flex items-baseline space-x-2 mb-4"><p class="text-3xl font-bold text-gray-900">₹${product.price.toLocaleString('en-IN')}</p><p class="text-lg text-gray-500 line-through">₹${product.originalPrice.toLocaleString('en-IN')}</p></div>
                        <p class="text-gray-700 mb-6">${product.description}</p>
                        <div class="flex items-center mb-6"><p class="font-semibold mr-4">Quantity:</p><div class="flex items-center border rounded-md"><button data-id="${product.id}" class="pdp-quantity-btn w-10 h-10" data-action="decrease">-</button><span id="pdp-quantity" class="w-12 text-center">1</span><button data-id="${product.id}" class="pdp-quantity-btn w-10 h-10" data-action="increase">+</button></div></div>
                        <button data-id="${product.id}" class="add-to-cart-pdp-btn w-full bg-yellow-400 text-black font-bold py-4 px-6 rounded-lg hover:bg-yellow-500 transition-colors text-lg">Add to Cart</button>
                        <div class="mt-8">${renderDeliveryTimelineHTML()}</div>
                        <div class="mt-8"><h3 class="text-2xl font-bold mb-4">Customer Reviews</h3>${reviewsHtml}</div>
                    </div>
                </div>
            </div>`;
        
        mainContent.classList.add('hidden');
        productDetailView.classList.remove('hidden');
        window.scrollTo(0, 0);
    }

    function showCheckoutView() {
        if (!mainContent || !productDetailView || !checkoutView) return;
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const cartSummaryHtml = cart.map(item => `<div class="flex justify-between items-center py-2 border-b"><div class="flex items-center space-x-3"><img src="${item.gallery[0]}" class="w-12 h-12 rounded-md object-cover"><div><p class="text-sm font-semibold">${item.name}</p><p class="text-xs text-gray-500">Qty: ${item.quantity}</p></div></div><p class="text-sm font-semibold">₹${(item.price * item.quantity).toLocaleString('en-IN')}</p></div>`).join('');

        checkoutView.innerHTML = `
            <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div id="checkout-content">
                    <button id="back-to-cart" class="mb-8 text-gray-600 hover:text-gray-900">&larr; Back to Cart</button>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <h2 class="text-2xl font-bold mb-6">Shipping Information</h2>
                            <form id="checkout-form" class="space-y-4">
                                <div class="grid grid-cols-2 gap-4">
                                    <div><label class="block text-sm font-medium text-gray-700">First Name</label><input type="text" name="First Name" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"></div>
                                    <div><label class="block text-sm font-medium text-gray-700">Last Name</label><input type="text" name="Last Name" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"></div>
                                </div>
                                <div><label class="block text-sm font-medium text-gray-700">WhatsApp Number</label><input type="tel" name="WhatsApp Number" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"></div>
                                <div><label class="block text-sm font-medium text-gray-700">House No. / Building Name</label><input type="text" name="House No" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"></div>
                                <div><label class="block text-sm font-medium text-gray-700">Full Address</label><input type="text" name="Address" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"></div>
                                <div><label class="block text-sm font-medium text-gray-700">Landmark</label><input type="text" name="Landmark" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"></div>
                                <div class="grid grid-cols-2 gap-4">
                                    <div><label class="block text-sm font-medium text-gray-700">Pincode</label><input type="text" name="Pincode" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"></div>
                                    <div><label class="block text-sm font-medium text-gray-700">City</label><input type="text" name="City" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"></div>
                                </div>
                                <div><label class="block text-sm font-medium text-gray-700">State</label><input type="text" name="State" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"></div>
                                <div><label class="block text-sm font-medium text-gray-700">Alternate Number (Optional)</label><input type="tel" name="Alternate Number" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"></div>
                                <div><label class="block text-sm font-medium text-gray-700">Any Instructions (Optional)</label><textarea name="Instructions" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"></textarea></div>
                            </form>
                        </div>
                        <div class="bg-gray-50 p-8 rounded-lg">
                            <h2 class="text-2xl font-bold mb-6">Order Summary</h2>
                            <div id="checkout-summary">${cartSummaryHtml}</div>
                            <div class="mt-6 pt-6 border-t space-y-2">
                                <div class="flex justify-between"><span>Subtotal</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
                                <div class="flex justify-between"><span>Shipping</span><span>FREE</span></div>
                                <div class="flex justify-between font-bold text-lg"><span>Total</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
                            </div>
                            <button id="submit-address-btn" class="w-full mt-8 bg-yellow-400 text-black font-bold py-4 px-6 rounded-lg hover:bg-yellow-500 transition-colors text-lg">Proceed to Payment</button>
                        </div>
                    </div>
                </div>
            </div>`;
        mainContent.classList.add('hidden');
        productDetailView.classList.add('hidden');
        checkoutView.classList.remove('hidden');
        window.scrollTo(0, 0);
    }

    function showPaymentPage() {
        if (!checkoutView) return;
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        currentOrder.amount = subtotal;
        currentOrder.id = Math.floor(100000 + Math.random() * 900000);

        const upiId = '8114070503-3@okbizaxis';
        const upiString = `upi://pay?pa=${upiId}&pn=SHOPPING%20FACTORY&am=${currentOrder.amount}&cu=INR&tn=Order%20ID%3A%20${currentOrder.id}`;
        const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiString)}`;

        checkoutView.innerHTML = `
            <div class="bg-gray-100 min-h-screen" style="font-family: 'Inter', sans-serif;">
                <div class="bg-blue-600 p-4 text-white flex items-center justify-center shadow-md relative">
                    <button id="back-to-checkout" class="text-2xl transition-transform hover:scale-110 absolute left-4 top-1/2 -translate-y-1/2">&larr;</button>
                    <div class="text-center">
                        <h2 class="font-bold text-lg">SHOPPING FACTORY</h2>
                        <div class="inline-flex items-center text-xs bg-white/20 px-2 py-1 rounded-full mt-1">
                            <i class="fas fa-shield-alt mr-1 text-green-300"></i> Trusted Business
                        </div>
                    </div>
                </div>
                <div class="p-4 sm:p-8 max-w-md mx-auto">
                    <div id="payment-options" class="bg-white p-6 rounded-lg shadow-md">
                        <div class="text-center mb-6">
                            <h3 class="text-lg font-semibold text-gray-800 mb-4">SCAN & PAY or Choose Below Options</h3>
                            <img src="${qrCodeUrl}" alt="UPI QR Code" class="w-48 h-48 mx-auto my-4 border-4 border-gray-200 rounded-lg p-1">
                            <p class="font-semibold">${upiId}</p>
                            <p class="font-bold text-2xl my-2">₹${currentOrder.amount.toLocaleString('en-IN')}</p>
                            <p class="text-sm text-gray-500">Order ID: ${currentOrder.id}</p>
                        </div>
                        <div class="space-y-3">
                            <a href="${upiString}" class="upi-payment-btn flex items-center justify-center w-full bg-gray-100 p-3 rounded-lg hover:bg-gray-200 transition-transform hover:scale-105">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/1200px-Google_Pay_Logo.svg.png" class="h-6 mr-3"> Pay with GPay
                            </a>
                            <a href="${upiString}" class="upi-payment-btn flex items-center justify-center w-full bg-gray-100 p-3 rounded-lg hover:bg-gray-200 transition-transform hover:scale-105">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/PhonePe_Logo.svg/2560px-PhonePe_Logo.svg.png" class="h-6 mr-3"> Pay with PhonePe
                            </a>
                            <a href="${upiString}" class="upi-payment-btn flex items-center justify-center w-full bg-gray-100 p-3 rounded-lg hover:bg-gray-200 transition-transform hover:scale-105">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Paytm_logo.png/2560px-Paytm_logo.png" class="h-6 mr-3"> Pay with Paytm
                            </a>
                            <a href="${upiString}" class="upi-payment-btn flex items-center justify-center w-full bg-gray-100 p-3 rounded-lg hover:bg-gray-200 transition-transform hover:scale-105">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" class="h-6 mr-3"> Any other App
                            </a>
                        </div>
                         <div class="mt-6">
                            <button id="paid-confirm-btn" class="group w-full bg-yellow-400 text-black font-bold py-3 px-6 rounded-lg hover:bg-yellow-500 transition-colors text-lg flex items-center justify-center">
                                CONFIRM THE PAYMENT
                                <i class="fab fa-whatsapp ml-2 transition-transform group-hover:scale-125 group-hover:rotate-12" style="color: #25D366;"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    function showConfirmationPopup() {
        if (!confirmationModal) return;
        const whatsappBtn = confirmationModal.querySelector('#whatsapp-share-btn');
        const whatsappLink = `https://wa.me/918114070503?text=Hi!%20I%20have%20placed%20an%20order.%20Order%20ID:%20${currentOrder.id}.%20Please%20find%20the%20payment%20screenshot%20attached.`;
        whatsappBtn.href = whatsappLink;

        confirmationModal.classList.remove('hidden');
        setTimeout(() => {
            confirmationModal.querySelector('.modal-box').classList.remove('scale-95');
        }, 10);
        
        cart = [];
        renderCart();
    }

    function hideConfirmationPopup() {
        if (!confirmationModal) return;
        confirmationModal.querySelector('.modal-box').classList.add('scale-95');
        setTimeout(() => {
            confirmationModal.classList.add('hidden');
        }, 300);
    }

    function hideAllViews() {
        mainContent.classList.remove('hidden');
        productDetailView.classList.add('hidden');
        checkoutView.classList.add('hidden');
        productDetailView.innerHTML = '';
        checkoutView.innerHTML = '';
    }

    // ==================================================================
    // CART LOGIC
    // ==================================================================
    function openCart() { if(cartDrawer) cartDrawer.classList.remove('translate-x-full'); }
    function closeCart() { if(cartDrawer) cartDrawer.classList.add('translate-x-full'); }

    function addToCart(productId, quantity = 1) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ ...product, quantity });
        }
        renderCart();
    }

    function adjustQuantity(productId, action) {
        const itemIndex = cart.findIndex(item => item.id === productId);
        if (itemIndex === -1) return;
        if (action === 'increase') {
            cart[itemIndex].quantity++;
        } else if (action === 'decrease') {
            cart[itemIndex].quantity--;
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1);
            }
        }
        renderCart();
    }

    // ==================================================================
    // MAIN EVENT LISTENER
    // ==================================================================
    document.body.addEventListener('click', (e) => {
        const target = e.target;

        if (target.closest('.shop-this-watch-btn')) {
            e.preventDefault();
            const productId = parseInt(target.dataset.id);
            if(productId) showProductDetailView(productId);
        }
        if (target.closest('#home-logo')) { e.preventDefault(); hideAllViews(); }
        if (target.closest('#cart-icon')) { e.preventDefault(); openCart(); }
        if (target.closest('#close-cart-btn')) { closeCart(); }
        if (target.closest('.quantity-btn')) {
            const productId = parseInt(target.dataset.id);
            adjustQuantity(productId, target.dataset.action);
        }
        if (target.closest('.remove-item-btn')) {
            const productId = parseInt(target.dataset.id);
            adjustQuantity(productId, 'decrease');
        }
        if (target.closest('#checkout-btn')) {
            closeCart();
            showCheckoutView();
        }
        if (target.closest('#back-to-cart')) {
            hideAllViews();
            openCart();
        }
        if (target.closest('#back-to-checkout')) {
            showCheckoutView();
        }
        if (target.closest('#continue-shopping-btn')) {
            hideConfirmationPopup();
            hideAllViews();
        }
        if (target.closest('#back-to-home-btn')) {
            hideAllViews();
        }
        if (target.closest('#submit-address-btn')) {
            const form = document.getElementById('checkout-form');
            if (form.checkValidity()) {
                showPaymentPage();
            } else {
                form.reportValidity();
            }
        }
        if (target.closest('#paid-confirm-btn')) {
            showConfirmationPopup();
        }

        const productCard = target.closest('.product-card');
        if (productCard) {
            if (target.closest('.add-to-cart-btn')) {
                const productId = parseInt(target.dataset.id);
                addToCart(productId);
                openCart();
            } else {
                const productId = parseInt(productCard.dataset.id);
                showProductDetailView(productId);
            }
        }

        if (target.closest('#back-to-shop')) { hideAllViews(); }
        if (target.closest('.add-to-cart-pdp-btn')) {
            const productId = parseInt(target.dataset.id);
            const quantity = parseInt(document.getElementById('pdp-quantity').textContent);
            addToCart(productId, quantity);
            openCart();
        }
        if (target.closest('.pdp-quantity-btn')) {
            const quantityEl = document.getElementById('pdp-quantity');
            let quantity = parseInt(quantityEl.textContent);
            if (target.dataset.action === 'increase') {
                quantity++;
            } else {
                quantity = Math.max(1, quantity - 1);
            }
            quantityEl.textContent = quantity;
        }
        if (target.closest('.gallery-thumb')) {
            document.querySelectorAll('.gallery-thumb').forEach(thumb => thumb.classList.remove('border-yellow-400'));
            target.closest('.gallery-thumb').classList.add('border-yellow-400');
            const mediaType = target.closest('.gallery-thumb').dataset.type;
            const mediaSrc = target.closest('.gallery-thumb').dataset.src;
            const mainMediaEl = document.getElementById('pdp-main-media');
            if (mediaType === 'image') {
                mainMediaEl.innerHTML = `<img src="${mediaSrc}" class="w-full h-full object-cover">`;
            } else {
                mainMediaEl.innerHTML = `<iframe class="w-full h-full" src="https://www.youtube.com/embed/${mediaSrc}?autoplay=1&mute=1&loop=1&playlist=${mediaSrc}&controls=0&showinfo=0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
            }
        }
    });
    
    // Initial Render
    renderProducts();
    renderCart();
    renderNewArrivals();
});
