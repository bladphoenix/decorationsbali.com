// Initialize Service Slider
const serviceSwiper = new Swiper('.service-slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 30 },
        1024: { slidesPerView: 3, spaceBetween: 40 }
    }
});

// Initialize Balloon Slider (Opsional, dibiarkan jika sewaktu-waktu dipakai lagi)
const balloonSwiper = new Swiper('.balloon-slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 30 },
        1024: { slidesPerView: 3, spaceBetween: 40 }
    }
});

// Initialize Testimonial Slider
const testimonialSwiper = new Swiper('.testimonial-slider', {
    loop: true,
    grabCursor: true,
    autoplay: {
        delay: 4000, 
        disableOnInteraction: false,
    },
    pagination: { el: '.testimonial-slider .swiper-pagination', clickable: true },
});

// Pause/Play toggle button for testimonials autoplay
const testiToggleBtn = document.getElementById('testimonial-toggle');
if (testiToggleBtn) {
    let testiPaused = false;
    testiToggleBtn.addEventListener('click', () => {
        const icon = document.getElementById('testimonial-toggle-icon');
        testiPaused = !testiPaused;
        if (testiPaused) {
            testimonialSwiper.autoplay.stop();
            icon.className = 'fa-solid fa-play';
            testiToggleBtn.setAttribute('aria-label', 'Play testimonials');
            testiToggleBtn.setAttribute('aria-pressed', 'true');
        } else {
            testimonialSwiper.autoplay.start();
            icon.className = 'fa-solid fa-pause';
            testiToggleBtn.setAttribute('aria-label', 'Pause testimonials');
            testiToggleBtn.setAttribute('aria-pressed', 'false');
        }
    });
}

// Header Scroll Effect
window.addEventListener('scroll', function() {
    const header = document.getElementById('main-header');
    const navLinks = header.querySelector('.nav-links');
    const logo = header.querySelector('a');
    const mobileBtn = document.getElementById('mobile-menu-btn');

    if (window.scrollY > 50) {
        header.classList.add('glass-header', 'shadow-xl', 'py-4');
        header.classList.remove('py-6');
        navLinks.classList.add('text-white');
        logo.classList.add('text-white');
        mobileBtn.classList.add('text-white');
    } else {
        header.classList.remove('glass-header', 'shadow-xl', 'py-4');
        header.classList.add('py-6');
    }
});

// Mobile Drawer Logic
const drawer = document.getElementById('mobile-drawer');
const drawerContent = drawer.querySelector('.drawer-content');
const openDrawerBtn = document.getElementById('mobile-menu-btn');
const closeDrawerBtn = document.getElementById('close-drawer');

function openDrawer() {
    drawer.classList.remove('opacity-0', 'pointer-events-none');
    drawerContent.classList.remove('translate-x-full');
}

function closeDrawer() {
    drawer.classList.add('opacity-0', 'pointer-events-none');
    drawerContent.classList.add('translate-x-full');
}

if (openDrawerBtn) openDrawerBtn.addEventListener('click', openDrawer);
if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
if (drawer) drawer.addEventListener('click', (e) => { if(e.target === drawer) closeDrawer(); });

document.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
});

// Modal Logic
const modal = document.getElementById('modal-container');
const modalClose = document.getElementById('modal-close');
const modalMainImg = document.getElementById('modal-main-img');
const modalThumbs = document.getElementById('modal-thumbs');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const modalDesc = document.getElementById('modal-desc');
const modalWaBtn = document.getElementById('modal-wa-btn');

function showModal(data, isSimple = false) {
    modalTitle.textContent = data.title;
    
    if (isSimple) {
        modalPrice.classList.add('hidden');
        modalDesc.classList.add('hidden');
        modalThumbs.classList.add('hidden');
    } else {
        modalPrice.classList.remove('hidden');
        modalDesc.classList.remove('hidden');
        modalThumbs.classList.remove('hidden');
        
        // Memasukkan data harga dari HTML ke dalam Modal
        modalPrice.textContent = data.price;
        modalPrice.setAttribute('data-usd', data.usd);
        modalPrice.setAttribute('data-idr', data.idr);
        modalDesc.textContent = data.desc;
    }
    
    modalThumbs.innerHTML = '';
    data.imgs.forEach((src, idx) => {
        if (isSimple && idx > 0) return; 
        const img = document.createElement('img');
        img.src = src;
        img.className = `h-20 w-20 object-cover rounded-lg cursor-pointer border-2 transition-all ${idx === 0 ? 'border-tropical opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`;
        img.onclick = () => {
            modalMainImg.src = src;
            document.querySelectorAll('#modal-thumbs img').forEach(t => {
                t.classList.add('border-transparent', 'opacity-60');
                t.classList.remove('border-tropical', 'opacity-100');
            });
            img.classList.remove('border-transparent', 'opacity-60');
            img.classList.add('border-tropical', 'opacity-100');
        };
        modalThumbs.appendChild(img);
        if(idx === 0) modalMainImg.src = src;
    });

    // Mengirim pesan WhatsApp yang rapi
    const waTextBase = "Hi Decorations Bali! I am interested in this setup: ";
    const waMsg = encodeURIComponent(`${waTextBase}*${data.title}*.`);
    modalWaBtn.href = `https://wa.me/6283134991870?text=${waMsg}`;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Logic saat tombol "View Details" pada Paket diklik
document.querySelectorAll('.view-detail').forEach(btn => {
    btn.onclick = (e) => {
        const card = e.target.closest('.service-card');
        const priceEl = card.querySelector('.pkg-price');
        
        const data = {
            title: card.querySelector('.pkg-name').textContent,
            price: priceEl.textContent,
            usd: priceEl.getAttribute('data-usd'),
            idr: priceEl.getAttribute('data-idr'),
            desc: card.querySelector('.pkg-desc').textContent,
            imgs: JSON.parse(card.dataset.imgs)
        };
        showModal(data, false);
    };
});

// Logic saat Gambar Portfolio diklik
document.querySelectorAll('.gallery-item').forEach(item => {
    item.onclick = () => {
        const data = {
            title: item.dataset.title || "Gallery Item",
            price: "",
            desc: "",
            imgs: [item.dataset.img || item.querySelector('img').src]
        };
        showModal(data, true);
    };
});

if (modalClose) {
    modalClose.onclick = () => {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    };
}

if (modal) {
    modal.onclick = (e) => {
        if(e.target === modal) modalClose.onclick();
    };
}

// Portfolio Logic (Dynamic Rendering)
let currentFilter = 'all';
let visibleCount = 6;

function renderGallery() {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    // Pastikan variabel galleryData sudah dideklarasikan di file gallery-data.js
    if (typeof galleryData === 'undefined') return;

    const filteredData = galleryData.filter(item => currentFilter === 'all' || item.category === currentFilter);
    const itemsToShow = filteredData.slice(0, visibleCount);

    itemsToShow.forEach(item => {
        const div = document.createElement('div');
        div.className = "gallery-item h-64 overflow-hidden rounded-2xl cursor-pointer border-2 border-transparent hover:border-tropical transition-all";
        div.setAttribute('data-category', item.category);
        div.setAttribute('data-aos', 'fade-up');
        
        div.innerHTML = `
            <img
                src="${item.img}"
                loading="lazy"
                class="w-full h-full object-cover hover:scale-110 transition-all duration-500"
                alt="${item.title}"
            />
        `;
        
        div.onclick = () => {
            const data = {
                title: item.title,
                price: "",
                desc: "",
                imgs: [item.img]
            };
            showModal(data, true);
        };
        
        grid.appendChild(div);
    });

    // Update Load More visibility
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        if (visibleCount >= filteredData.length) {
            loadMoreBtn.classList.add('hidden');
        } else {
            loadMoreBtn.classList.remove('hidden');
        }
    }
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active', 'bg-tropical', 'text-white'));
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.add('border-white/20'));
        
        btn.classList.add('active', 'bg-tropical', 'text-white');
        btn.classList.remove('border-white/20');
        
        // Auto-scroll the horizontal slider so the active button is centered (mobile)
        const bar = btn.parentElement;
        if (bar && bar.scrollWidth > bar.clientWidth + 1) {
            const barRect = bar.getBoundingClientRect();
            const btnRect = btn.getBoundingClientRect();
            const delta = (btnRect.left - barRect.left) + btnRect.width / 2 - bar.clientWidth / 2;
            bar.scrollBy({ left: delta, behavior: 'smooth' });
        }

        currentFilter = btn.dataset.filter;
        visibleCount = 6;
        renderGallery();
    };
});

const loadMoreBtn = document.getElementById('load-more-btn');
if (loadMoreBtn) {
    loadMoreBtn.onclick = () => {
        visibleCount += 6;
        renderGallery();
    };
}

// Contact Form to WhatsApp
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const service = document.getElementById('contact-service').value;
        const message = document.getElementById('contact-message').value;
        
        const waText = `Hi Decorations Bali!

*New Inquiry from Website*
*Name:* ${name}
*Email:* ${email}
*Service:* ${service}
*Message:* ${message}`;

        const waUrl = `https://wa.me/6283134991870?text=${encodeURIComponent(waText)}`;
        window.open(waUrl, '_blank');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }
});