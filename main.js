// Portfolio Website JavaScript

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initParticles();
    initTypewriter();
    initScrollAnimations();
    initSkillsChart();
    initSmoothScrolling();
});

// Particle Background using p5.js
function initParticles() {
    new p5(function(p) {
        let particles = [];
        let numParticles = 50;
        
        p.setup = function() {
            let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particles-canvas');
            
            // Create particles
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 6),
                    opacity: p.random(0.3, 0.8)
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            // Update and draw particles
            for (let particle of particles) {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(0, 212, 255, particle.opacity * 255);
                p.noStroke();
                p.circle(particle.x, particle.y, particle.size);
            }
            
            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    let dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    if (dist < 100) {
                        p.stroke(0, 212, 255, (1 - dist / 100) * 50);
                        p.strokeWeight(1);
                        p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    }
                }
            }
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// Typewriter Effect
function initTypewriter() {
    const typed = new Typed('#typed-text', {
        strings: [
            'AI & Machine Learning Student',
            'Reinforcement Learning Researcher',
            'Computer Vision Enthusiast',
            'Algorithm Designer',
            'Software Developer'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Scroll Animations
function initScrollAnimations() {
    // Animate skill items
    const skillItems = document.querySelectorAll('.skill-item');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [20, 0],
                    duration: 800,
                    easing: 'easeOutQuart',
                    delay: anime.stagger(200)
                });
            }
        });
    }, observerOptions);
    
    skillItems.forEach(item => {
        observer.observe(item);
    });
    
    // Animate timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
    
    // Animate project cards on scroll
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
        observer.observe(card);
        
        card.addEventListener('mouseenter', function() {
            anime({
                targets: card,
                scale: 1.05,
                rotateX: 5,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: card,
                scale: 1,
                rotateX: 0,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
    });
}

// Skills Radar Chart
function initSkillsChart() {
    const chartDom = document.getElementById('skills-chart');
    const myChart = echarts.init(chartDom);
    
    const option = {
        backgroundColor: 'transparent',
        radar: {
            indicator: [
                { name: 'Python', max: 100 },
                { name: 'Research', max: 100 },
                { name: 'Algorithms', max: 100 },
                { name: 'Machine Learning', max: 100 },
                { name: 'Reinforcement Learning', max: 100 },
                { name: 'Computer Vision', max: 100 },
                { name: 'Data Analysis', max: 100 },
                { name: 'Software Engineering', max: 100 }
            ],
            shape: 'polygon',
            splitNumber: 4,
            axisName: {
                color: '#4ecdc4',
                fontSize: 12,
                fontFamily: 'JetBrains Mono'
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(0, 212, 255, 0.2)'
                }
            },
            splitArea: {
                show: false
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(0, 212, 255, 0.3)'
                }
            }
        },
        series: [{
            name: 'Skills',
            type: 'radar',
            data: [{
                value: [85, 70, 75, 80, 80, 70, 80, 70],
                name: 'Current Level',
                areaStyle: {
                    color: 'rgba(0, 212, 255, 0.2)'
                },
                lineStyle: {
                    color: '#00d4ff',
                    width: 2
                },
                itemStyle: {
                    color: '#00d4ff'
                }
            }],
            animationDuration: 2000,
            animationEasing: 'cubicOut'
        }]
    };
    
    myChart.setOption(option);
    
    // Responsive chart
    window.addEventListener('resize', function() {
        myChart.resize();
    });
}

// // Smooth Scrolling for Navigation
// function initSmoothScrolling() {
//     const navLinks = document.querySelectorAll('.nav-link');
    
//     navLinks.forEach(link => {
//         link.addEventListener('click', function(e) {
//             e.preventDefault();
            
//             const targetId = this.getAttribute('href');
//             const targetElement = document.querySelector(targetId);
            
//             if (targetElement) {
//                 const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                
//                 window.scrollTo({
//                     top: offsetTop,
//                     behavior: 'smooth'
//                 });
//             }
//         });
//     });
// }

function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          const offsetTop = targetElement.offsetTop - 80; // fixed header
          window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
      }
    });
  });
}

// Add scroll-based navbar transparency
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('nav');
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
    } else {
        navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    }
});

// Add loading animation for images
// document.addEventListener('DOMContentLoaded', function() {
//     const images = document.querySelectorAll('img');
    
//     images.forEach(img => {
//         img.addEventListener('load', function() {
//             anime({
//                 targets: this,
//                 opacity: [0, 1],
//                 duration: 500,
//                 easing: 'easeOutQuart'
//             });
//         });
        
//         // Set initial opacity to 0
//         img.style.opacity = '0';
//     });
// });
document.addEventListener('DOMContentLoaded', function () {
  const images = document.querySelectorAll('img');

  images.forEach(img => {
    const fadeIn = () => {
      anime({
        targets: img,
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutQuart'
      });
    };

    if (img.complete && img.naturalWidth > 0) {
      // Already loaded (cached): just show it (or animate if you want)
      img.style.opacity = '1';      // or: img.style.opacity = '0'; requestAnimationFrame(fadeIn);
    } else {
      img.style.opacity = '0';
      img.addEventListener('load', fadeIn, { once: true });
      img.addEventListener('error', () => { img.style.opacity = '1'; }, { once: true });
    }
  });
});


// Add hover effects for buttons
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('a[class*="bg-"]');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                duration: 200,
                easing: 'easeOutQuart'
            });
        });
        
        button.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuart'
            });
        });
    });
});

// Add intersection observer for gradient text animation
function initGradientTextAnimation() {
    const gradientTexts = document.querySelectorAll('.gradient-text');
    
    const gradientObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    scale: [0.9, 1],
                    duration: 1000,
                    easing: 'easeOutElastic(1, .8)'
                });
            }
        });
    }, { threshold: 0.5 });
    
    gradientTexts.forEach(text => {
        text.style.opacity = '0';
        gradientObserver.observe(text);
    });
}

// Initialize gradient text animation
document.addEventListener('DOMContentLoaded', initGradientTextAnimation);