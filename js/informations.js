// Gestion du menu mobile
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

// Navigation par ancres fluide
document.addEventListener('DOMContentLoaded', function() {
    // Configuration du menu mobile
    setupMobileMenu();
    
    // Navigation fluide pour les liens d'ancrage
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition - headerOffset;
                
                window.scrollBy({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Mise à jour de l'URL sans rechargement
                history.pushState(null, null, '#' + targetId);
            }
        });
    });
    
    // Mise en surbrillance de la navigation active
    function updateActiveNavigation() {
        const sections = document.querySelectorAll('.anchor-target');
        const navLinks = document.querySelectorAll('.sidebar-nav a');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('bg-blue-100', 'text-blue-700', 'font-semibold');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('bg-blue-100', 'text-blue-700', 'font-semibold');
            }
        });
    }
    
    // Mise à jour de la navigation au scroll
    window.addEventListener('scroll', updateActiveNavigation);
    
    // Mise à jour initiale
    updateActiveNavigation();
    
    // Gestion des accordéons pour la FAQ
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordion = this.closest('.accordion');
            const content = accordion.querySelector('.accordion-content');
            const icon = this.querySelector('.accordion-icon');
            
            // Fermer tous les autres accordéons
            document.querySelectorAll('.accordion').forEach(otherAccordion => {
                if (otherAccordion !== accordion && otherAccordion.classList.contains('accordion-open')) {
                    otherAccordion.classList.remove('accordion-open');
                    otherAccordion.querySelector('.accordion-icon').style.transform = 'rotate(0deg)';
                }
            });
            
            // Basculer l'état de l'accordéon actuel
            accordion.classList.toggle('accordion-open');
            
            // Animer l'icône
            if (accordion.classList.contains('accordion-open')) {
                icon.style.transform = 'rotate(180deg)';
            } else {
                icon.style.transform = 'rotate(0deg)';
            }
        });
    });
    
    // Ouvrir le premier accordéon par défaut
    const firstAccordion = document.querySelector('.accordion');
    if (firstAccordion) {
        firstAccordion.classList.add('accordion-open');
        firstAccordion.querySelector('.accordion-icon').style.transform = 'rotate(180deg)';
    }
    
    // Gestion des liens de navigation latérale
    const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition - headerOffset;
                
                window.scrollBy({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                history.pushState(null, null, '#' + targetId);
            }
        });
    });
});

// Fonction pour retourner à l'accueil
function goToHome() {
    window.location.href = 'index.html';
}

// Afficher/masquer le bouton de retour en haut
window.addEventListener('scroll', function() {
    const backToTopButton = document.getElementById('back-to-top');
    if (backToTopButton) {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.remove('hidden');
        } else {
            backToTopButton.classList.add('hidden');
        }
    }
});

// Fonction pour remonter en haut de page
function backToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}