// 1. Mock Database
const posts = [
    {
        id: 0,
        title: "The Future of Web Development in 2026",
        category: "Tech",
        date: "Oct 24, 2026",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        content: "Web development is evolving rapidly. With the rise of AI-assisted coding, developers are now focusing more on architecture and less on boilerplate. WebAssembly is making browser-based applications faster than ever..."
    },
    {
        id: 1,
        title: "Mastering CSS Grid in 5 Minutes",
        category: "CSS",
        date: "Oct 22, 2026",
        image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        content: "CSS Grid is a powerful layout system. It allows you to create complex responsive web design layouts more easily and consistently across browsers..."
    },
    {
        id: 2,
        title: "JavaScript ES2026 Features You Should Know",
        category: "JavaScript",
        date: "Oct 20, 2026",
        image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        content: "The new ECMAScript updates have landed. From new array methods to enhanced pattern matching, here is what you need to know to stay ahead..."
    },
    {
        id: 3,
        title: "Why AI Will Not Replace Developers",
        category: "AI",
        date: "Oct 18, 2026",
        image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        content: "There is a fear that AI will take over coding jobs. However, AI is a tool, not a replacement. Creativity, problem-solving, and empathy are human traits that AI cannot mimic..."
    },
    {
        id: 4,
        title: "Building a Portfolio that Gets You Hired",
        category: "Career",
        date: "Oct 15, 2026",
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        content: "Your portfolio is your brand. It's not just about showing code; it's about showing how you solve problems. Keep it clean, keep it relevant..."
    },
    {
        id: 5,
        title: "Understanding React Hooks vs Classes",
        category: "JavaScript",
        date: "Oct 10, 2026",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        content: "React Hooks revolutionized how we write components. They allow you to use state and other React features without writing a class..."
    }
];

const grid = document.getElementById('blog-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const modal = document.getElementById('modal-overlay');

// 2. Initial Render
renderPosts(posts);

// 3. Render Logic
function renderPosts(data) {
    grid.innerHTML = '';
    data.forEach(post => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.setAttribute('onclick', `openModal(${post.id})`);
        
        card.innerHTML = `
            <img src="${post.image}" class="card-img" alt="${post.title}">
            <div class="card-body">
                <div class="card-meta">
                    <span class="badge" style="font-size: 0.7rem;">${post.category}</span>
                    <span>${post.date}</span>
                </div>
                <h3>${post.title}</h3>
                <span class="read-more">Read More <i class="fas fa-arrow-right"></i></span>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 4. Filtering Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');

        const category = btn.getAttribute('data-filter');
        
        if (category === 'all') {
            renderPosts(posts);
        } else {
            const filtered = posts.filter(post => post.category === category);
            renderPosts(filtered);
        }
    });
});

// 5. Search Logic
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = posts.filter(post => 
        post.title.toLowerCase().includes(term) || 
        post.content.toLowerCase().includes(term)
    );
    renderPosts(filtered);
});

// 6. Modal Logic
window.openModal = function(id) {
    const post = posts.find(p => p.id === id);
    
    document.getElementById('modal-img').src = post.image;
    document.getElementById('modal-category').innerText = post.category;
    document.getElementById('modal-title').innerText = post.title;
    document.getElementById('modal-date').innerText = post.date;
    document.getElementById('modal-body').innerText = post.content;
    
    modal.classList.add('active');
}

window.closeModal = function() {
    modal.classList.remove('active');
}

// Close on background click
modal.addEventListener('click', (e) => {
    if(e.target === modal) closeModal();
});