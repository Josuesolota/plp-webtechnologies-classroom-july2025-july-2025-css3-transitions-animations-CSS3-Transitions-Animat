// Part 2: JavaScript Functions — Scope, Parameters & Return Values

// Global scope variables
const bannerButton = document.getElementById('read-more-btn');
const mainBanner = document.getElementById('main-banner');
let isAnimationActive = false; // Global state to control the animation

// Theme toggle button
const themeToggleBtn = document.getElementById('theme-toggle');

// Store original excerpts for reverting
const originalExcerpts = new Map();
document.querySelectorAll('.news-card').forEach(card => {
    const excerptElement = card.querySelector('.news-card__excerpt');
    originalExcerpts.set(card.id || card.querySelector('.news-card__title').textContent, excerptElement.textContent);
});
// Special handling for the main banner, as it has a specific ID
originalExcerpts.set(mainBanner.id, mainBanner.querySelector('.banner-card__excerpt').textContent);


/**
 * A global function that demonstrates scope and parameters.
 * It returns a string that can be used in an alert or log.
 * @param {string} newsTitle - The title of the news story.
 * @param {string} action - The action that was triggered (e.g., "read", "shared").
 * @returns {string} - A confirmation message.
 */
function logNewsAction(newsTitle, action) {
    const message = `The news story "${newsTitle}" was marked as "${action}".`; // Local scope variable
    console.log(message);
    return message;
}

// Click event for the main banner button
// UPDATED: The alert has been removed from this event
bannerButton.addEventListener('click', () => {
    const newsTitle = mainBanner.querySelector('.banner-card__title').textContent;
    logNewsAction(newsTitle, "read"); // Still logs to console, but no alert
    
    // Part 3: Combining CSS Animations with JavaScript
    togglePulseAnimation();
});

/**
 * A function that calculates and returns a value.
 * @param {number} baseClicks - The base number of clicks.
 * @param {number} bonusClicks - Extra clicks from user interaction.
 * @returns {number} - The total number of clicks.
 */
function calculateTotalClicks(baseClicks, bonusClicks) {
    let total = baseClicks + bonusClicks; // Local scope variable
    return total;
}

// Example of using the calculation function
const totalClicksExample = calculateTotalClicks(10, 5);
console.log(`Total clicks: ${totalClicksExample}`);

// --- Interaction Functions ---
/**
 * UPDATED FUNCTION: This function now toggles between displaying the full text
 * from a data attribute and the original excerpt, changing the button text accordingly.
 * @param {HTMLButtonElement} button - The clicked button.
 */
function showFullArticle(button) {
    const card = button.closest('.news-card, .banner-card');
    const excerpt = card.querySelector('.news-card__excerpt, .banner-card__excerpt');
    const fullText = card.dataset.fullText;
    
    // Determine the key for the original excerpt (using ID if available, otherwise title)
    const cardId = card.id || card.querySelector('.news-card__title, .banner-card__title').textContent;
    const originalExcerptText = originalExcerpts.get(cardId);


    if (button.textContent === 'View Details' || button.textContent === 'Read More') {
        excerpt.textContent = fullText;
        button.textContent = 'Hide Details';
        button.classList.add('active-detail'); // Add a class for active state styling
    } else {
        excerpt.textContent = originalExcerptText; // Revert to stored original excerpt
        if (card.classList.contains('banner-card')) {
            button.textContent = 'Read More';
        } else {
            button.textContent = 'View Details';
        }
        button.classList.remove('active-detail'); // Remove active state class
    }
}

// Add click event to all "View Details" and banner "Read More" buttons
document.querySelectorAll('.news-card__button, #read-more-btn').forEach(button => {
    button.addEventListener('click', () => {
        showFullArticle(button);
    });
});

/**
 * Function that adds or removes a CSS class to trigger the pulse animation.
 * This demonstrates the integration of JS and CSS.
 */
function togglePulseAnimation() {
    isAnimationActive = !isAnimationActive; // Inverts the state
    
    if (isAnimationActive) {
        mainBanner.classList.add('animate-pulse');
        // Set a timeout to stop the animation
        setTimeout(() => {
            mainBanner.classList.remove('animate-pulse');
            isAnimationActive = false;
        }, 5000); // Stop the animation after 5 seconds
    } else {
        mainBanner.classList.remove('animate-pulse');
    }
}

// --- Theme Toggle Logic ---
themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');

    // Store user's preference
    if (document.body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

// Apply saved theme on load
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.body.classList.remove('light-theme', 'dark-theme'); // Clear default
        document.body.classList.add(`${savedTheme}-theme`);
    }
});