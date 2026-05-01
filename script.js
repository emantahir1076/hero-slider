const slidesData = [
{
    id: 1,
    title: "AI Project Demo",
    description: "Machine learning model with 95% accuracy rate",
    image: "https://picsum.photos/id/1/1920/800",  // WORKING IMAGE
    buttonText: "View Project",
    buttonLink: "#project1"
},
{
    id: 2,
    title: "Web Development",
    description: "Custom websites that convert visitors into customers", 
    image: "https://picsum.photos/id/2/1920/800",  // WORKING IMAGE
    buttonText: "Learn More",
    buttonLink: "#service1" 
},
{
    id: 3,
    title: "Mobile Apps",
    description: "Beautiful, fast apps for iOS and Android",
    image: "https://picsum.photos/id/3/1920/800",  // WORKING IMAGE
    buttonText: "View Portfolio",
    buttonLink: "#portfolio"
}];

class HeroSlider {
    constructor(slidesData) {
        this.slides = slidesData;
        this.currentIndex = 0;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 4500;
        
        // Start everything
        this.renderSlides();
        this.renderDots();
        this.attachEventListeners();
        this.startAutoPlay();
        this.showSlide(0);
    }
    
    renderSlides() {
        const slidesContainer = document.querySelector('.slides');
        slidesContainer.innerHTML = this.slides.map((slide, index) => `
            <div class="slide" data-index="${index}" style="background-image: url('${slide.image}')">
                <div class="slide-content">
                    <h2>${slide.title}</h2>
                    <p>${slide.description}</p>
                    <a href="${slide.buttonLink}" class="btn">${slide.buttonText}</a>
                </div>
            </div>
        `).join('');
        console.log('Slides rendered:', this.slides.length);
    }
    
    renderDots() {
        const dotsContainer = document.querySelector('.dots');
        dotsContainer.innerHTML = this.slides.map((_, index) => `
            <div class="dot" data-dot-index="${index}"></div>
        `).join('');
        console.log('Dots rendered');
    }
    
    showSlide(index) {
        // Fix index if out of bounds
        if (index < 0) index = this.slides.length - 1;
        if (index >= this.slides.length) index = 0;
        
        this.currentIndex = index;
        console.log('Showing slide:', index);
        
        // Update slides visibility
        const slides = document.querySelectorAll('.slide');
        console.log('Found slides:', slides.length);
        
        slides.forEach((slide, i) => {
            if (i === this.currentIndex) {
                slide.classList.add('active');
                console.log('Activated slide:', i);
            } else {
                slide.classList.remove('active');
            }
        });
        
        // Update dots
        document.querySelectorAll('.dot').forEach((dot, i) => {
            if (i === this.currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    nextSlide() {
        console.log('Next slide clicked');
        this.showSlide(this.currentIndex + 1);
        this.resetAutoPlay();
    }
    
    prevSlide() {
        console.log('Previous slide clicked');
        this.showSlide(this.currentIndex - 1);
        this.resetAutoPlay();
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            console.log('Auto-rotating...');
            this.nextSlide();
        }, this.autoPlayDelay);
        console.log('Auto-play started');
    }
    
    resetAutoPlay() {
        clearInterval(this.autoPlayInterval);
        this.startAutoPlay();
    }
    
    attachEventListeners() {
        // Previous button
        const prevBtn = document.querySelector('.prev');
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prevSlide());
            console.log('Prev button attached');
        }
        
        // Next button
        const nextBtn = document.querySelector('.next');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextSlide());
            console.log('Next button attached');
        }
        
        // Dot buttons - wait for them to be created
        setTimeout(() => {
            document.querySelectorAll('.dot').forEach((dot) => {
                dot.addEventListener('click', (e) => {
                    const index = parseInt(e.target.dataset.dotIndex);
                    console.log('Dot clicked:', index);
                    this.showSlide(index);
                    this.resetAutoPlay();
                });
            });
        }, 100);
        
        // Keyboard arrows
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                console.log('Left arrow pressed');
                this.prevSlide();
            } else if (e.key === 'ArrowRight') {
                console.log('Right arrow pressed');
                this.nextSlide();
            }
        });
        
        // Pause on hover
        const slider = document.querySelector('.hero-slider');
        if (slider) {
            slider.addEventListener('mouseenter', () => {
                console.log('Mouse entered - pausing');
                clearInterval(this.autoPlayInterval);
            });
            
            slider.addEventListener('mouseleave', () => {
                console.log('Mouse left - resuming');
                this.startAutoPlay();
            });
        }
    }
}

// START THE SLIDER when page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, starting slider...');
    const mySlider = new HeroSlider(slidesData);
    console.log('Slider is ready! 🚀');
});