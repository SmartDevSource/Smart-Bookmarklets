// Language switching functionality
const langButtons = document.querySelectorAll('.lang-btn');
const elementsToTranslate = document.querySelectorAll('[data-en]');

langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;

        // Update active button
        langButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update document language
        document.documentElement.lang = lang;

        // Translate elements
        elementsToTranslate.forEach(element => {
            if (element.dataset[lang]) {
                element.textContent = element.dataset[lang];
            }
        });

        // Store preference
        localStorage.setItem('preferred-language', lang);
    });
});

// Load saved language preference
const savedLang = localStorage.getItem('preferred-language');
if (savedLang && savedLang === 'fr') {
    document.querySelector('[data-lang="fr"]').click();
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add some interactive animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards and steps for animation
document.querySelectorAll('.feature-card, .step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add hover effects to bookmarklet links
document.querySelectorAll('.bookmarklet-link').forEach(link => {
    link.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-2px) scale(1.05)';
        this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
    });

    link.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = 'none';
    });
});

// Add copy functionality for code snippets (if needed)
function addCopyButton(codeElement) {
    const copyBtn = document.createElement('button');
    copyBtn.innerHTML = '📋 Copy';
    copyBtn.style.cssText = `
                position: absolute;
                top: 10px;
                right: 10px;
                background: rgba(255,255,255,0.2);
                border: none;
                color: white;
                padding: 5px 10px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 12px;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;

    const container = codeElement.parentElement;
    container.style.position = 'relative';
    container.appendChild(copyBtn);

    container.addEventListener('mouseenter', () => {
        copyBtn.style.opacity = '1';
    });

    container.addEventListener('mouseleave', () => {
        copyBtn.style.opacity = '0';
    });

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(codeElement.textContent);
        copyBtn.innerHTML = '✅ Copied!';
        setTimeout(() => {
            copyBtn.innerHTML = '📋 Copy';
        }, 2000);
    });
}

// Apply copy buttons to code displays (if any exist)
// document.querySelectorAll('.code-display').forEach(addCopyButton);

// Add floating action button for quick access
const fab = document.createElement('div');
fab.innerHTML = '🚀';
fab.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            cursor: pointer;
            box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
            transition: all 0.3s ease;
            z-index: 1000;
        `;

fab.addEventListener('click', () => {
    document.querySelector('#bookmarklets').scrollIntoView({
        behavior: 'smooth'
    });
});

fab.addEventListener('mouseenter', () => {
    fab.style.transform = 'scale(1.1)';
    fab.style.boxShadow = '0 6px 25px rgba(102, 126, 234, 0.6)';
});

fab.addEventListener('mouseleave', () => {
    fab.style.transform = 'scale(1)';
    fab.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.4)';
});

document.body.appendChild(fab);

// Hide FAB when at bookmarklets section
window.addEventListener('scroll', () => {
    const bookmarkletsSection = document.querySelector('#bookmarklets');
    const rect = bookmarkletsSection.getBoundingClientRect();

    if (rect.top <= window.innerHeight && rect.bottom >= 0) {
        fab.style.opacity = '0';
        fab.style.pointerEvents = 'none';
    } else {
        fab.style.opacity = '1';
        fab.style.pointerEvents = 'auto';
    }
});

// Définir l'alerte personnalisée globalement
window.showAlert = function () {
    const alertBox = document.getElementById("custom-alert");
    const alertMsg = document.getElementById("custom-alert-message");

    const lang = document.querySelector(".lang-btn.active")?.dataset.lang || "en";
    const messages = {
        en: "👉 To install: Drag this card to your bookmarks bar, or right-click and choose “Bookmark this link”.",
        fr: "👉 Pour installer : Glissez cette carte dans votre barre de favoris, ou clic droit puis “Ajouter aux favoris”."
    };
    alertMsg.textContent = messages[lang] || messages.en;

    alertBox.classList.remove("hidden");
    alertBox.style.display = "flex";
    alertBox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // lock scroll
};

// Fonction pour fermer l'alerte
window.closeAlert = function () {
    const alertBox = document.getElementById("custom-alert");
    alertBox.classList.add("hidden");
    alertBox.style.display = "none";
    alertBox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
};


document.addEventListener('DOMContentLoaded', () => {
    const alertBox = document.getElementById("custom-alert");
    const alertClose = document.getElementById("custom-alert-close");

    alertClose.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.closeAlert(); // utilise la fonction globale
    });

    // Si tu veux fermer aussi en cliquant sur le fond
    alertBox.addEventListener("click", (e) => {
        if (e.target === alertBox) {
            window.closeAlert();
        }
    });

    // Et avec la touche ESC
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") window.closeAlert();
    });
    
    const steps = [
        {
            id: 'whatsapp-telegram-translator',
            bookmarklet: Bookmarklets.get('whatsAppTelegramTranslator'),
            title: '🌐 WhatsApp | Telegram Text Translator'
        },
        {
            id: 'chatgpt-auto-prompt',
            bookmarklet: Bookmarklets.get('chatgptAutoPrompt'),
            title: '🤖 ChatGPT Auto Prompt'
        }
    ];

    const createDragLink = (stepInfo) => {
        const link = document.createElement('a');
        link.href = 'javascript:' + encodeURIComponent(stepInfo.bookmarklet);
        link.textContent = stepInfo.title;
        link.title = 'Drag me to your favorites bar!';
        link.classList.add('drag-link');
        link.setAttribute('draggable', 'true');

        // --- Drag & Drop
        link.addEventListener('dragstart', e => {
            const bookmarkletHref = 'javascript:' + encodeURIComponent(stepInfo.bookmarklet);
            e.dataTransfer.setData('text/plain', bookmarkletHref);
            e.dataTransfer.setData('text/uri-list', bookmarkletHref);
        });

        // --- Click déclenche l'alerte
        link.addEventListener('click', e => {
            e.preventDefault();  // empêche le navigateur de suivre le href
            e.stopPropagation(); // bloque propagation pour pas que d'autres listeners interfèrent
            showAlert();         // ← ton alerte custom
        });

        return link;
    };

    steps.forEach(stepInfo => {
        const stepEl = document.getElementById(stepInfo.id);
        if (!stepEl) return;

        stepEl.style.position = 'relative'; // sécurité si pas déjà
        const dragLink = createDragLink(stepInfo);
        stepEl.insertBefore(dragLink, stepEl.firstChild);

        // Click sur le reste de la carte déclenche aussi l'alerte
        stepEl.addEventListener('click', e => {
            if (!e.target.classList.contains('drag-link')) {
                e.preventDefault();
                e.stopPropagation();
                showAlert();
            }
        });
    });

});
