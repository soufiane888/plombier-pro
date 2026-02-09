// Fonction de défilement fluide
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Menu mobile
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuBackdrop = document.getElementById('mobile-menu-backdrop');
    const menuIcon = mobileMenuBtn.querySelector('i');
    const body = document.body;
    
    if (mobileMenuBtn && mobileMenu) {
        function toggleMenu() {
            const isOpen = !mobileMenu.classList.contains('hidden');
            
            if (isOpen) {
                // Fermer le menu
                mobileMenu.classList.add('hidden');
                mobileMenuBackdrop.classList.add('hidden');
                body.classList.remove('menu-open');
                
                // Restaurer l'icône burger
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
                menuIcon.style.transform = 'rotate(0deg)';
            } else {
                // Ouvrir le menu
                mobileMenu.classList.remove('hidden');
                mobileMenuBackdrop.classList.remove('hidden');
                body.classList.add('menu-open');
                
                // Changer l'icône en croix avec animation
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-times');
                menuIcon.style.transform = 'rotate(180deg)';
            }
        }
        
        mobileMenuBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleMenu();
        });
        
        // Fermer le menu en cliquant sur l'arrière-plan
        mobileMenuBackdrop.addEventListener('click', toggleMenu);
        
        // Fermer le menu en cliquant sur un lien
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                toggleMenu();
            });
        });
        
        // Fermer le menu si on clique ailleurs sur la page
        document.addEventListener('click', (e) => {
            if (!mobileMenu.classList.contains('hidden') && 
                !mobileMenu.contains(e.target) && 
                !mobileMenuBtn.contains(e.target)) {
                toggleMenu();
            }
        });
        
        // Fermer le menu si on redimensionne la fenêtre en desktop
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768 && !mobileMenu.classList.contains('hidden')) {
                toggleMenu();
            }
        });
    }
}

// Gestion des avis clients
let currentRating = 0;

// Charger les avis depuis l'API
async function loadReviews() {
    try {
        const response = await fetch('tables/reviews?sort=created_at&limit=6');
        const data = await response.json();
        displayReviews(data.data);
    } catch (error) {
        console.error('Erreur lors du chargement des avis:', error);
        // Afficher des avis par défaut en cas d'erreur
        displayDefaultReviews();
    }
}

// Afficher les avis
function displayReviews(reviews) {
    const container = document.getElementById('reviews-container');
    container.innerHTML = '';
    
    reviews.forEach(review => {
        const reviewElement = createReviewElement(review);
        container.appendChild(reviewElement);
    });
}

// Créer un élément d'avis
function createReviewElement(review) {
    const div = document.createElement('div');
    div.className = 'bg-white rounded-lg shadow-lg p-6 card-hover animate-fadeIn';
    
    const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    const date = new Date(review.created_at).toLocaleDateString('fr-FR');
    
    div.innerHTML = `
        <div class="flex items-center mb-4">
            <div class="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-semibold">
                ${review.name.charAt(0).toUpperCase()}
            </div>
            <div class="ml-3">
                <div class="font-semibold">${review.name}</div>
                <div class="text-sm text-gray-600">${date}</div>
            </div>
        </div>
        <div class="star-rating mb-2">${stars}</div>
        <div class="text-sm text-blue-600 font-semibold mb-2">${review.service}</div>
        <p class="text-gray-700">${review.comment}</p>
    `;
    
    return div;
}

// Afficher des avis par défaut en cas d'erreur
function displayDefaultReviews() {
    const defaultReviews = [
        {
            name: "Marie Dubois",
            rating: 5,
            comment: "Intervention rapide et efficace ! Le plombier est arrivé en moins de 30 minutes pour une fuite urgente.",
            service: "Dépannage d'urgence",
            created_at: "2024-01-15T10:30:00Z"
        },
        {
            name: "Martin F.",
            rating: 5,
            comment: "Excellente prestation pour l'installation complète de notre salle de bain. Travail soigné et prix corrects.",
            service: "Installation & Rénovation",
            created_at: "2024-01-10T14:20:00Z"
        },
          {
            name: "Jean-Pierre M.",
            rating: 5,
            comment: "Excellente prestation d'urgence pour uen fuite dans notre cuisine. Travail minicieux et prix corrects.",
            service: "Urgence",
            created_at: "2024-05-10T14:20:00Z"
        },
          {
            name: "Jean Delarue",
            rating: 5,
            comment: "Excellente prestation pour changement de sanitaire dans notre salle de bain. Travail soigné et prix corrects.",
            service: "Dépannage",
            created_at: "2024-10-10T14:20:00Z"
        },
             {
            name: "Marie K.",
            rating: 5,
            comment: "Excellente prestation pour changement de sanitaire dans notre salle de bain. Travail soigné et prix corrects.",
            service: "Dépannage",
            created_at: "2024-10-10T14:20:00Z"
        },
             {
            name: "Melanie Labella",
            rating: 5,
            comment: "Excellente prestation pour changement de sanitaire dans notre salle de bain. Travail soigné et prix corrects.",
            service: "Dépannage",
            created_at: "2024-10-10T14:20:00Z"
        }
    ];
    
    displayReviews(defaultReviews);
}

// Système de notation par étoiles
function setupStarRating() {
    const stars = document.querySelectorAll('#review-form .star-rating i');
    
    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            currentRating = index + 1;
            updateStarDisplay(currentRating);
        });
        
        star.addEventListener('mouseenter', () => {
            updateStarDisplay(index + 1);
        });
    });
    
    document.querySelector('#review-form .star-rating').addEventListener('mouseleave', () => {
        updateStarDisplay(currentRating);
    });
}

// Mettre à jour l'affichage des étoiles
function updateStarDisplay(rating) {
    const stars = document.querySelectorAll('#review-form .star-rating i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('far');
            star.classList.add('fas');
        } else {
            star.classList.remove('fas');
            star.classList.add('far');
        }
    });
}

// Afficher le formulaire d'avis
function showReviewForm() {
    document.getElementById('review-modal').classList.remove('hidden');
    setupStarRating();
}

// Cacher le formulaire d'avis
function hideReviewForm() {
    document.getElementById('review-modal').classList.add('hidden');
    document.getElementById('review-form').reset();
    currentRating = 0;
    updateStarDisplay(0);
}

// Soumettre un nouvel avis
document.getElementById('review-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('reviewer-name').value,
        rating: currentRating,
        comment: document.getElementById('review-comment').value,
        service: document.getElementById('review-service').value,
        created_at: new Date().toISOString()
    };
    
    if (currentRating === 0) {
        alert('Veuillez sélectionner une note');
        return;
    }
    
    try {
        const response = await fetch('tables/reviews', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            hideReviewForm();
            loadReviews(); // Recharger les avis
            alert('Merci pour votre avis ! Il sera publié après modération.');
        } else {
            alert('Erreur lors de l\'envoi de l\'avis. Veuillez réessayer.');
        }
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur de connexion. Veuillez réessayer.');
    }
});

// Gestion du formulaire de contact
document.getElementById('contact-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('contact-name').value,
        phone: document.getElementById('contact-phone').value,
        email: document.getElementById('contact-email').value,
        service: document.getElementById('contact-service').value,
        message: document.getElementById('contact-message').value,
        created_at: new Date().toISOString()
    };
    
    try {
        // Ici vous pouvez envoyer les données à votre API de contact
        // Pour cette démo, nous simulons une réponse positive
        alert('Votre demande a été envoyée avec succès ! Nous vous contacterons rapidement.');
        document.getElementById('contact-form').reset();
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de l\'envoi du message. Veuillez réessayer.');
    }
});

// Animation au défilement
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeIn');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    document.querySelectorAll('.card-hover').forEach(el => {
        observer.observe(el);
    });
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM chargé, initialisation...'); // Pour le débogage
    
    // Initialiser le menu mobile en premier
    setupMobileMenu();
    
    // Charger les avis
    loadReviews();
    
    // Configurer les animations au défilement
    setupScrollAnimations();
    
    console.log('Initialisation terminée'); // Pour le débogage
});

// Fermer le formulaire d'avis en cliquant sur l'arrière-plan
document.getElementById('review-modal').addEventListener('click', (e) => {
    if (e.target.id === 'review-modal') {
        hideReviewForm();
    }
});