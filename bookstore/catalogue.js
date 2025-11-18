// This script runs when the DOM is fully loaded and ready.
document.addEventListener('DOMContentLoaded', () => {
    const catalogueBody = document.getElementById('catalogue-body');
    const sortFilter = document.getElementById('sort-filter');
    const catalogueTitle = document.getElementById('catalogue-title');

    // --- DATA: REAL BOOKS MATCHING YOUR UPLOADED IMAGES ---
    const allBooks = [
        // --- CSE BOOKS ---
        {
            id: "cse001",
            title: "XML Bible",
            author: "Elliotte Rusty Harold",
            publisher: "Wiley",
            price: 750.00,
            category: "cse",
            image: "pics/xml bible.webp"
        },
        {
            id: "cse002",
            title: "Artificial Intelligence",
            author: "Russell & Norvig",
            publisher: "Pearson",
            price: 1200.00,
            category: "cse",
            image: "pics/ai.webp"
        },
        {
            id: "cse003",
            title: "Digital Design",
            author: "M. Morris Mano",
            publisher: "Prentice Hall",
            price: 550.00,
            category: "cse",
            image: "pics/used-digital-design-third-edition-by-m-morris-mano-used-original-imagfyarf4hd3wdr.webp"
        },

        // --- ECE BOOKS ---
        {
            id: "ece001",
            title: "Signals & Systems",
            author: "Oppenheim & Willsky",
            publisher: "Prentice Hall",
            price: 980.00,
            category: "ece",
            image: "pics/sigbals.webp"
        },
        {
            id: "ece002",
            title: "Control Systems Engineering",
            author: "Norman S. Nise",
            publisher: "Wiley",
            price: 890.00,
            category: "ece",
            image: "pics/control system.webp"
        },

        // --- EEE BOOKS ---
        {
            id: "eee001",
            title: "Power System Analysis",
            author: "Charles A. Gross",
            publisher: "Wiley",
            price: 920.00,
            category: "eee",
            image: "pics/power system.webp"
        },
        {
            // Reusing Control Systems for EEE as it's a common subject
            id: "eee002",
            title: "Control Systems Engineering",
            author: "Norman S. Nise",
            publisher: "Wiley",
            price: 890.00,
            category: "eee",
            image: "pics/control system.webp"
        },

        // --- CIVIL BOOKS ---
        {
            id: "civ001",
            title: "Fluid Mechanics",
            author: "Yunus A. Cengel",
            publisher: "McGraw Hill",
            price: 850.00,
            category: "civil",
            image: "pics/fluid.webp"
        },
        {
            id: "civ002",
            title: "Structural Analysis",
            author: "R. C. Hibbeler",
            publisher: "Pearson",
            price: 1100.00,
            category: "civil",
            image: "pics/Structural-Analysis-Hibbeler-8th-ed-Textbook-1-320.webp"
        }
    ];

    /**
     * Renders a list of books to the table in the DOM.
     */
    function displayBooks(books) {
        if (!catalogueBody) return;

        catalogueBody.innerHTML = '';
        
        const params = new URLSearchParams(window.location.search);
        const category = params.get('category');
        const searchTerm = params.get('search');

        let filteredBooks = books;

        // Filtering Logic
        if (category) {
            if (catalogueTitle) catalogueTitle.textContent = `${category.toUpperCase()} Book Catalogue`;
            filteredBooks = books.filter(book => book.category === category);
        }

        if (searchTerm) {
            if (catalogueTitle) catalogueTitle.textContent = `Search Results for "${searchTerm}"`;
            filteredBooks = filteredBooks.filter(book =>
                book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                book.author.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        // No Results Logic
        const noResultsMsg = document.getElementById('no-results-message');
        if (filteredBooks.length === 0) {
            if (noResultsMsg) noResultsMsg.classList.remove('hidden');
        } else {
            if (noResultsMsg) noResultsMsg.classList.add('hidden');
        }

        // Rendering Logic
        filteredBooks.forEach(book => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <img src="${book.image}" alt="${book.title} Cover" class="w-16 h-20 object-cover rounded shadow-sm border border-gray-200">
                </td>
                <td class="font-semibold text-gray-800">${book.title}</td>
                <td class="text-gray-600">${book.author}</td>
                <td class="text-gray-500 text-sm">${book.publisher}</td>
                <td class="price-text font-bold text-green-700">₹${book.price.toFixed(2)}</td>
                <td>
                    <div class="flex flex-col space-y-2">
                        <button class="add-to-cart-btn bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500 text-sm font-medium transition shadow-sm" 
                            data-id="${book.id}" 
                            data-title="${book.title}" 
                            data-author="${book.author}" 
                            data-price="${book.price}" 
                            data-image="${book.image}">
                            Add to Cart
                        </button>
                        <button class="add-to-wishlist-btn text-blue-600 hover:text-blue-800 text-xs font-semibold hover:underline" 
                            data-id="${book.id}" 
                            data-title="${book.title}" 
                            data-author="${book.author}" 
                            data-price="${book.price}" 
                            data-image="${book.image}">
                            Add to Wishlist
                        </button>
                    </div>
                </td>
            `;
            catalogueBody.appendChild(row);
        });

        attachButtonListeners();
    }

    function attachButtonListeners() {
        // Cart Buttons
        const cartButtons = document.querySelectorAll('.add-to-cart-btn');
        cartButtons.forEach(button => {
            const newBtn = button.cloneNode(true);
            button.parentNode.replaceChild(newBtn, button);
            
            newBtn.addEventListener('click', () => {
                const book = {
                    id: newBtn.dataset.id,
                    title: newBtn.dataset.title,
                    author: newBtn.dataset.author,
                    price: parseFloat(newBtn.dataset.price),
                    image: newBtn.dataset.image,
                    quantity: 1
                };
                
                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                const existingBookIndex = cart.findIndex(item => item.id === book.id);

                if (existingBookIndex > -1) {
                    cart[existingBookIndex].quantity += 1;
                } else {
                    cart.push(book);
                }

                localStorage.setItem('cart', JSON.stringify(cart));
                
                // Visual Feedback
                newBtn.textContent = 'Added!';
                newBtn.classList.add('bg-green-500', 'text-white');
                newBtn.classList.remove('bg-yellow-400', 'text-black');
                
                setTimeout(() => {
                    newBtn.textContent = 'Add to Cart';
                    newBtn.classList.remove('bg-green-500', 'text-white');
                    newBtn.classList.add('bg-yellow-400', 'text-black');
                }, 2000);

                window.parent.postMessage('update-cart-icon', '*');
            });
        });

        // Wishlist Buttons
        const wishlistButtons = document.querySelectorAll('.add-to-wishlist-btn');
        wishlistButtons.forEach(button => {
            const newBtn = button.cloneNode(true);
            button.parentNode.replaceChild(newBtn, button);

            newBtn.addEventListener('click', () => {
                const book = {
                    id: newBtn.dataset.id,
                    title: newBtn.dataset.title,
                    author: newBtn.dataset.author,
                    price: parseFloat(newBtn.dataset.price),
                    image: newBtn.dataset.image
                };

                let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
                const exists = wishlist.find(item => item.id === book.id);

                if (!exists) {
                    wishlist.push(book);
                    localStorage.setItem('wishlist', JSON.stringify(wishlist));
                    alert(`${book.title} added to wishlist!`);
                } else {
                    alert('This book is already in your wishlist.');
                }
            });
        });
    }

    function sortCatalogue() {
        const sortValue = sortFilter.value;
        // Need to re-access allBooks or current filtered state. 
        // For simplicity in this structure, we will sort the 'allBooks' array 
        // but realistically we should sort the currently viewed subset.
        // However, since displayBooks refilters anyway, this works:
        
        // We need to access the 'allBooks' defined in the outer scope.
        // NOTE: In strict scope, we should pass it. 
        // But since it is in the closure, it's fine.
        
        // Let's create a copy to sort
        let booksToSort = [...allBooks]; 
        
        if (sortValue !== 'default') {
            booksToSort.sort((a, b) => {
                if (sortValue === 'price-asc') {
                    return a.price - b.price;
                } else {
                    return b.price - a.price;
                }
            });
        }
        displayBooks(booksToSort);
    }

    if (sortFilter) {
        sortFilter.addEventListener('change', sortCatalogue);
    }

    // Initial load
    displayBooks(allBooks);
});