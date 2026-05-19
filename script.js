const books = [
    {
        id: 1,
        title: "Project Hail Mary",
        author: "Andy Weir",
        genre: "Science Fiction",
        progress: 65,
        cover: "https://images.unsplash.com/photo-1614544048536-0d28caf77f41?w=200&h=300&fit=crop"
    },
    {
        id: 2,
        title: "Educated",
        author: "Tara Westover",
        genre: "Memoir",
        progress: 30,
        cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=300&fit=crop"
    },
    {
        id: 3,
        title: "The Name of the Wind",
        author: "Patrick Rothfuss",
        genre: "Fantasy",
        progress: 82,
        cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200&h=300&fit=crop"
    },
    {
        id: 4,
        title: "Deep Work",
        author: "Cal Newport",
        genre: "Productivity",
        progress: 15,
        cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=200&h=300&fit=crop"
    },
    {
        id: 5,
        title: "Circe",
        author: "Madeline Miller",
        genre: "Mythology",
        progress: 47,
        cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200&h=300&fit=crop"
    }
];

// Render books
function renderBooks() {
    const grid = document.getElementById('booksGrid');
    
    if (!grid) {
        console.error('booksGrid element not found');
        return;
    }
    
    grid.innerHTML = books.map(book => `
        <div class="book-card">
            <img src="${book.cover}" alt="${book.title}" class="book-cover" onerror="this.src='https://via.placeholder.com/90x130/a67c52/ffffff?text=${encodeURIComponent(book.title.substring(0,2))}'">
            <div class="book-info">
                <div>
                    <div class="book-title">${book.title}</div>
                    <div class="book-author">${book.author}</div>
                    <span class="book-genre">${book.genre}</span>
                </div>
                <div class="progress-section">
                    <div class="progress-label">
                        <span class="progress-text">Progress</span>
                        <span class="progress-percent">${book.progress}%</span>
                    </div>
                    <div class="book-progress-bar">
                        <div class="book-progress-fill" style="width: ${book.progress}%"></div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Active nav item
function setActive(element) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    element.classList.add('active');
    
    const text = element.querySelector('.nav-item-left span:last-child').textContent;
    const count = element.querySelector('.nav-count').textContent;
    
    const sectionTitle = document.getElementById('sectionTitle');
    const sectionCount = document.getElementById('sectionCount');
    
    if (sectionTitle) sectionTitle.textContent = text;
    if (sectionCount) sectionCount.textContent = count + ' books';
}

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    
    if (!searchInput) {
        console.error('searchInput element not found');
        return;
    }
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.book-card');
        
        cards.forEach(card => {
            const title = card.querySelector('.book-title').textContent.toLowerCase();
            const author = card.querySelector('.book-author').textContent.toLowerCase();
            
            card.style.display = (title.includes(searchTerm) || author.includes(searchTerm)) ? 'flex' : 'none';
        });
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    renderBooks();
    setupSearch();
});