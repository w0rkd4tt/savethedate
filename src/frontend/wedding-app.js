// ==========================================
// WEDDING INVITATION APPLICATION
// ==========================================
// File này tự động render thông tin từ wedding-config.js

// Load configuration
const config = WEDDING_CONFIG;

// ============ INIT ON PAGE LOAD ============
document.addEventListener('DOMContentLoaded', () => {
    initWeddingInvitation();
});

// ============ MAIN INIT FUNCTION ============
function initWeddingInvitation() {
    // Render basic info
    renderCoupleNames();
    renderWeddingDate();
    renderWeddingVenue();
    renderTimeline();

    // Init animations
    if (config.animation.enablePetals) {
        initPetals();
    }

    // Init timeline observer
    initTimelineObserver();

    // Init RSVP
    if (!config.rsvp.enabled) {
        document.getElementById('rsvpButton').style.display = 'none';
    }
}

// ============ RENDER FUNCTIONS ============

function renderCoupleNames() {
    const names = `${config.groom.name} & ${config.bride.name}`;
    document.getElementById('coupleNames').textContent = names;
    document.getElementById('footerNames').textContent = names + ' - Together Forever';
}

function renderWeddingDate() {
    document.getElementById('weddingDate').textContent = config.wedding.date;
}

function renderWeddingVenue() {
    const timeElement = document.getElementById('weddingTime');
    timeElement.innerHTML = `${config.wedding.time}<br>${config.wedding.fullDate}`;

    const venueElement = document.getElementById('weddingVenue');
    venueElement.innerHTML = `
        ${config.wedding.venue.name}<br>
        ${config.wedding.venue.address}<br>
        ${config.wedding.venue.city}
    `;
}

function renderTimeline() {
    const container = document.getElementById('timelineContainer');
    container.innerHTML = '';

    config.timeline.forEach((milestone, index) => {
        const position = index % 2 === 0 ? 'left' : 'right';

        const item = document.createElement('div');
        item.className = `timeline-item ${position}`;
        item.setAttribute('data-milestone', index + 1);

        item.innerHTML = `
            <div class="timeline-content" onclick="openModal(${index + 1})">
                <span class="timeline-icon">${milestone.icon}</span>
                <div class="timeline-date">${milestone.year}</div>
                <div class="timeline-title">${milestone.title}</div>
                <div class="timeline-description">
                    ${milestone.shortDescription}
                </div>
            </div>
        `;

        container.appendChild(item);
    });
}

// ============ PETAL ANIMATION ============

function createPetal() {
    const petal = document.createElement('div');
    petal.className = 'petal';
    const petals = ['🌸', '🌺', '🌼', '🌻', '🌷'];
    petal.textContent = petals[Math.floor(Math.random() * petals.length)];
    petal.style.left = Math.random() * 100 + '%';
    petal.style.animationDuration = (Math.random() * 8 + 8) + 's';
    petal.style.animationDelay = Math.random() * 3 + 's';
    document.getElementById('petals').appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 20000);
}

function initPetals() {
    for (let i = 0; i < 12; i++) {
        createPetal();
    }
    setInterval(createPetal, 2000);
}

// ============ TIMELINE OBSERVER ============

const timelineObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    if (config.animation.enableSparkles) {
                        createSparkles(entry.target);
                    }
                }, parseInt(entry.target.dataset.delay || 0));
                timelineObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    }
);

function initTimelineObserver() {
    const items = document.querySelectorAll('.timeline-item');
    items.forEach((item, index) => {
        item.dataset.delay = index * 200;
        timelineObserver.observe(item);
    });
}

// ============ SPARKLES EFFECT ============

function createSparkles(item) {
    const sparkleCount = 5;
    const content = item.querySelector('.timeline-content');
    if (!content) return;

    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'absolute';
        sparkle.style.width = '4px';
        sparkle.style.height = '4px';
        sparkle.style.background = config.colors.primary;
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '100';

        const startX = Math.random() * content.offsetWidth;
        const startY = Math.random() * content.offsetHeight;
        sparkle.style.left = startX + 'px';
        sparkle.style.top = startY + 'px';

        content.appendChild(sparkle);

        const angle = Math.random() * Math.PI * 2;
        const distance = 50 + Math.random() * 50;
        const duration = 800 + Math.random() * 400;

        sparkle.animate([
            {
                transform: 'translate(0, 0) scale(0)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(1)`,
                opacity: 0
            }
        ], {
            duration: duration,
            easing: 'ease-out'
        }).onfinish = () => sparkle.remove();
    }
}

// ============ MODAL FUNCTIONS ============

function openModal(milestoneId) {
    const modal = document.getElementById('milestoneModal');
    const milestone = config.timeline[milestoneId - 1];

    document.getElementById('modalImage').textContent = milestone.icon;
    document.getElementById('modalEmoticon').textContent = milestone.emoticon;
    document.getElementById('modalTitle').textContent = `${milestone.title} - ${milestone.titleVi}`;
    document.getElementById('modalDescription').textContent = milestone.fullDescription;

    modal.classList.add('active');
    document.body.classList.add('modal-open');

    // Confetti for last milestone
    if (milestoneId === config.timeline.length && config.animation.enableConfetti) {
        setTimeout(() => createConfetti(), 800);
    }
}

function closeModal() {
    const modal = document.getElementById('milestoneModal');
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

// ============ RSVP FUNCTIONS ============

function openRSVPModal() {
    const modal = document.getElementById('rsvpModal');
    modal.classList.add('active');
    document.body.classList.add('modal-open');
}

function closeRSVPModal() {
    const modal = document.getElementById('rsvpModal');
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

function submitRSVP(event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById('guestName').value,
        email: document.getElementById('guestEmail').value,
        phone: document.getElementById('guestPhone').value,
        message: document.getElementById('guestMessage').value,
        timestamp: new Date().toISOString()
    };

    // Save to localStorage if enabled
    if (config.rsvp.saveToLocal) {
        let rsvps = JSON.parse(localStorage.getItem('weddingRSVPs') || '[]');
        rsvps.push(formData);
        localStorage.setItem('weddingRSVPs', JSON.stringify(rsvps));
    }

    // Send to API if configured
    if (config.rsvp.apiEndpoint) {
        fetch(config.rsvp.apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => console.log('RSVP sent to server:', data))
        .catch(error => console.error('Error sending RSVP:', error));
    }

    // Show success message
    alert(`Cảm ơn ${formData.name} đã xác nhận tham dự!\n\nLời chúc của bạn: "${formData.message}"\n\nChúng mình rất mong được gặp bạn tại đám cưới! 💕`);

    // Reset form and close modal
    event.target.reset();
    closeRSVPModal();

    // Confetti effect
    if (config.animation.enableConfetti) {
        createConfetti();
    }
}

// ============ CONFETTI EFFECT ============

function createConfetti() {
    const colors = [config.colors.primary, config.colors.secondary, '#ffb6c1', '#fffacd'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            document.body.appendChild(confetti);

            const duration = Math.random() * 3 + 2;
            const angle = Math.random() * 360;

            confetti.animate([
                {
                    transform: 'translateY(0) rotate(0deg)',
                    opacity: 1
                },
                {
                    transform: `translateY(${window.innerHeight + 100}px) rotate(${angle}deg)`,
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => confetti.remove();
        }, i * 30);
    }
}

// ============ UTILITY FUNCTIONS ============

function scrollToTimeline() {
    document.getElementById('timeline').scrollIntoView({
        behavior: 'smooth'
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    const milestoneModal = document.getElementById('milestoneModal');
    const rsvpModal = document.getElementById('rsvpModal');

    if (event.target === milestoneModal) {
        closeModal();
    }
    if (event.target === rsvpModal) {
        closeRSVPModal();
    }
}

// Parallax effect for hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ============ EXPORT FOR DEBUGGING ============
window.getWeddingRSVPs = function() {
    const rsvps = JSON.parse(localStorage.getItem('weddingRSVPs') || '[]');
    console.table(rsvps);
    return rsvps;
};

window.clearWeddingRSVPs = function() {
    localStorage.removeItem('weddingRSVPs');
    console.log('All RSVPs cleared!');
};
