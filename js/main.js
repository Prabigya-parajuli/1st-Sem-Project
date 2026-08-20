// ===== Navigation Toggle =====
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
}

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== Recipe Data =====
const recipes = [
    {
        id: 'pasta',
        name: 'Creamy Garlic Parmesan Pasta',
        category: 'main',
        time: '25 mins',
        servings: '4 servings',
        image: 'images/recipe1.jpg',
        description: 'A rich and creamy pasta dish with garlic, parmesan, and fresh herbs.',
        ingredients: [
            '12 oz fettuccine pasta',
            '4 cloves garlic, minced',
            '1 cup heavy cream',
            '1 cup grated parmesan cheese',
            '2 tbsp butter',
            'Salt and pepper to taste',
            'Fresh parsley for garnish'
        ],
        instructions: [
            'Cook pasta according to package instructions.',
            'In a large skillet, melt butter over medium heat.',
            'Add garlic and sauté until fragrant, about 1 minute.',
            'Pour in heavy cream and bring to a simmer.',
            'Stir in parmesan cheese until sauce thickens.',
            'Add cooked pasta and toss to coat.',
            'Season with salt and pepper.',
            'Garnish with fresh parsley and extra parmesan.'
        ]
    },
    {
        id: 'salmon',
        name: 'Grilled Salmon with Vegetables',
        category: 'healthy',
        time: '30 mins',
        servings: '2 servings',
        image: 'images/recipe2.jpg',
        description: 'Perfectly grilled salmon with seasonal vegetables.',
        ingredients: [
            '2 salmon fillets',
            '1 zucchini, sliced',
            '1 bell pepper, sliced',
            '2 tbsp olive oil',
            '1 lemon',
            'Fresh dill',
            'Salt and pepper to taste'
        ],
        instructions: [
            'Preheat grill or grill pan to medium-high heat.',
            'Brush salmon and vegetables with olive oil.',
            'Season with salt, pepper, and fresh dill.',
            'Grill vegetables for 5-7 minutes, turning occasionally.',
            'Grill salmon for 6-8 minutes, skin side down first.',
            'Flip salmon and grill for another 2-3 minutes.',
            'Squeeze fresh lemon juice over everything.',
            'Serve immediately with grilled vegetables.'
        ]
    },
    {
        id: 'cake',
        name: 'Chocolate Lava Cake',
        category: 'dessert',
        time: '20 mins',
        servings: '6 servings',
        image: 'images/recipe3.jpg',
        description: 'Individual chocolate cakes with a gooey molten center.',
        ingredients: [
            '8 oz dark chocolate',
            '1/2 cup butter',
            '3 eggs',
            '1/3 cup sugar',
            '1/4 cup flour',
            'Pinch of salt',
            'Butter and cocoa for ramekins'
        ],
        instructions: [
            'Preheat oven to 425°F (220°C).',
            'Melt chocolate and butter together.',
            'Whisk eggs and sugar until light and fluffy.',
            'Fold chocolate mixture into eggs.',
            'Gently fold in flour and salt.',
            'Pour into greased ramekins.',
            'Bake for 12-14 minutes.',
            'Let cool for 1 minute, then invert onto plates.'
        ]
    }
];

// ===== Render Recipes =====
function renderRecipes(recipeList, containerId = 'recipe-grid') {
    const container = document.getElementById(containerId);
    
    if (!container) return;
    
    container.innerHTML = '';
    
    recipeList.forEach(recipe => {
        const card = document.createElement('article');
        card.className = 'recipe-card loading';
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.name}" loading="lazy">
            <div class="recipe-content">
                <h3>${recipe.name}</h3>
                <p class="recipe-meta">
                    <span><i class="fas fa-clock"></i> ${recipe.time}</span>
                    <span><i class="fas fa-users"></i> ${recipe.servings}</span>
                </p>
                <p class="recipe-description">${recipe.description}</p>
                <button class="recipe-btn" onclick="showRecipeDetails('${recipe.id}')">
                    View Recipe
                </button>
            </div>
        `;
        container.appendChild(card);
        
        // Add animation class after a small delay
        setTimeout(() => {
            card.classList.add('show');
        }, 100);
    });
}

// ===== Show Recipe Details =====
function showRecipeDetails(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    
    if (!recipe) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'recipe-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <h2>${recipe.name}</h2>
            <div class="modal-body">
                <div class="ingredients">
                    <h3>Ingredients</h3>
                    <ul>
                        ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                </div>
                <div class="instructions">
                    <h3>Instructions</h3>
                    <ol>
                        ${recipe.instructions.map(inst => `<li>${inst}</li>`).join('')}
                    </ol>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Close modal
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        modal.remove();
        document.body.style.overflow = 'auto';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
            document.body.style.overflow = 'auto';
        }
    });
}

// ===== Search and Filter =====
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');

if (searchInput && categoryFilter) {
    const filterRecipes = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const category = categoryFilter.value;
        
        const filtered = recipes.filter(recipe => {
            const matchesSearch = recipe.name.toLowerCase().includes(searchTerm);
            const matchesCategory = category === 'all' || recipe.category === category;
            
            return matchesSearch && matchesCategory;
        });
        
        renderRecipes(filtered);
    };
    
    searchInput.addEventListener('input', filterRecipes);
    categoryFilter.addEventListener('change', filterRecipes);
    
    // Initial render on recipes page
    if (document.getElementById('recipe-grid')) {
        renderRecipes(recipes);
    }
}

// ===== Newsletter Form =====
const newsletterForm = document.getElementById('newsletter-form');
const formMessage = document.getElementById('form-message');

if (newsletterForm && formMessage) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email) {
            formMessage.textContent = 'Thank you for subscribing! Check your email.';
            formMessage.style.color = '#4caf50';
            newsletterForm.reset();
            
            // Clear message after 3 seconds
            setTimeout(() => {
                formMessage.textContent = '';
            }, 3000);
        } else {
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.style.color = '#ff0000';
        }
    });
}

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('FlavorFusion website loaded successfully!');
    
    // Add loading animation to elements
    const elements = document.querySelectorAll('.recipe-card, .featured-section h2, .newsletter-content');
    
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('show');
        }, index * 200);
    });
});

// ===== View Recipe Function =====
function viewRecipe(recipeId) {
    showRecipeDetails(recipeId);
}