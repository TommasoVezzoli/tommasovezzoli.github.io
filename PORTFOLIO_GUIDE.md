# Portfolio Website Code Guide

## Table of Contents
1. [Overview](#overview)
2. [File Structure](#file-structure)
3. [HTML Pages Breakdown](#html-pages-breakdown)
4. [CSS and Styling](#css-and-styling)
5. [JavaScript Functionality](#javascript-functionality)
6. [Customization Guide](#customization-guide)
7. [Adding New Content](#adding-new-content)
8. [Technical Details](#technical-details)
9. [Performance Optimization](#performance-optimization)
10. [Troubleshooting](#troubleshooting)

## Overview

This portfolio website is built with modern web technologies and follows a clean, modular architecture. The site uses a dark theme with neon blue accents, featuring interactive elements and smooth animations to showcase your AI/ML expertise.

**Key Technologies Used:**
- HTML5 with semantic structure
- Tailwind CSS for styling
- Vanilla JavaScript for interactivity
- Anime.js for animations
- ECharts.js for data visualization
- p5.js for particle effects
- Typed.js for typewriter effects

## File Structure

```
/mnt/okcomputer/output/
├── index.html              # Main landing page
├── projects.html           # Projects showcase
├── about.html             # About me and skills
├── contact.html           # Contact form and info
├── main.js               # Main JavaScript functionality
├── resources/            # Assets folder
│   ├── avatar.jpg        # Profile picture
│   ├── hero-bg.jpg       # Hero background
│   ├── project-21eyes.jpg # Project screenshot
│   └── project-sudoku.jpg # Project screenshot
├── design.md             # Design documentation
├── interaction.md        # Interaction documentation
├── outline.md           # Project structure
└── PORTFOLIO_GUIDE.md   # This guide
```

## HTML Pages Breakdown

### index.html - Main Landing Page
**Purpose:** First impression page with hero section and project preview

**Key Sections:**
1. **Navigation Bar** - Fixed header with smooth scroll links
2. **Hero Section** - Animated background, profile photo, typewriter name
3. **Projects Preview** - Grid of 6 featured projects with hover effects
4. **Skills Radar** - Interactive ECharts visualization
5. **Education Timeline** - Academic journey with achievements
6. **Contact CTA** - Call-to-action with social links

**Important Elements:**
- Particle background canvas (`#particles-canvas`)
- Typewriter effect container (`#typed-text`)
- Skills chart container (`#skills-chart`)
- Project cards with data attributes for filtering

### projects.html - Projects Showcase
**Purpose:** Detailed view of all projects with filtering capabilities

**Key Features:**
- Project filtering by technology (ML, CV, RL, Algorithms)
- Detailed project descriptions with technical specifications
- GitHub links and technology tags
- Grid layout with responsive design

**Filtering System:**
- Uses data attributes (`data-category`) for each project card
- JavaScript filters projects based on button clicks
- Smooth animations for showing/hiding projects

### about.html - About & Skills
**Purpose:** Personal introduction and detailed skills breakdown

**Key Sections:**
1. **Personal Introduction** - Background story and photo
2. **Skills Visualization** - Progress bars and treemap chart
3. **Experience Timeline** - Research and work experience
4. **Personal Interests** - Volunteering, sports, languages

**Skills Chart:**
- Treemap visualization using ECharts
- Hierarchical data structure showing skill relationships
- Color-coded categories with animation

### contact.html - Contact & Social
**Purpose:** Contact information and professional networking

**Key Features:**
- Contact form with validation
- Multiple contact methods (email, GitHub, academic)
- Current availability status
- Areas of interest tags
- Location and timezone information

**Form Handling:**
- Client-side validation
- Simulated submission (replace with actual endpoint)
- Success/error feedback

## CSS and Styling

### Design System
**Color Palette:**
- Primary Dark: `#1a1a1a` (background)
- Accent Blue: `#00d4ff` (highlights, links)
- Secondary Cyan: `#4ecdc4` (complementary)
- Text Light: `#e0e0e0` (main text)

**Typography:**
- Display Font: "JetBrains Mono" (headings, code)
- Body Font: "Inter" (readable text)
- Accent Font: "Space Grotesk" (special elements)

### Key CSS Classes

**Layout & Effects:**
```css
.gradient-text          /* Gradient text effect */
.glow-border           /* Neon border with shadow */
.project-card          /* Project card styling */
.skill-item            /* Skills animation target */
.timeline-item         /* Timeline animation target */
```

**Animations:**
- Smooth transitions on hover states
- Fade-in animations for scroll-triggered content
- Scale and rotation effects for interactive elements

## JavaScript Functionality

### main.js - Core Features

**1. Particle Background (`initParticles`)**
- p5.js canvas for animated particles
- Network connections between nearby particles
- Responsive to window resizing
- Performance optimized with limited particle count

**2. Typewriter Effect (`initTypewriter`)**
- Typed.js implementation
- Multiple rotating strings for role descriptions
- Customizable speed and delay settings
- Looping animation with cursor

**3. Scroll Animations (`initScrollAnimations`)**
- Intersection Observer API for performance
- Anime.js powered fade-in effects
- Staggered animations for multiple elements
- Hover effects for project cards

**4. Skills Chart (`initSkillsChart`)**
- ECharts radar chart visualization
- Custom color scheme matching design
- Animated data entry
- Responsive design

**5. Smooth Scrolling (`initSmoothScrolling`)**
- Navigation link handling
- Offset calculation for fixed header
- Smooth scroll behavior

### Animation Libraries Integration

**Anime.js Usage:**
```javascript
// Element animations
anime({
    targets: '.selector',
    opacity: [0, 1],
    translateY: [20, 0],
    duration: 800,
    easing: 'easeOutQuart'
});

// Staggered animations
anime({
    targets: '.multiple-elements',
    delay: anime.stagger(100) // 100ms delay between each
});
```

**ECharts Configuration:**
- Custom color schemes
- Animation durations
- Responsive options
- Interactive tooltips

## Customization Guide

### 1. Updating Personal Information

**In HTML files, update:**
- Name and title in hero sections
- Contact information (emails, social links)
- Academic details (GPA, coursework, dates)
- Project descriptions and links

**Example:**
```html
<!-- Update in index.html -->
<h1 class="font-mono text-5xl md:text-7xl font-bold mb-4">
    <span class="gradient-text">Your Name Here</span>
</h1>

<!-- Update contact links -->
<a href="mailto:your.email@domain.com" class="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg">
    Get In Touch
</a>
```

### 2. Modifying the Design

**Color Scheme Changes:**
```css
:root {
    --primary-dark: #your-color;    /* Background */
    --accent-blue: #your-color;     /* Primary accent */
    --secondary-cyan: #your-color;  /* Secondary accent */
    --text-light: #your-color;      /* Text color */
}
```

**Typography Changes:**
Update the Google Fonts import and CSS variables:
```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font:wght@400;700&display=swap');

.font-mono { font-family: 'Your Font', monospace; }
```

### 3. Adding New Projects

**In projects.html, add new project card:**
```html
<div class="project-card rounded-xl p-6 glow-border" data-category="ml cv" data-project="new-project">
    <div class="mb-4">
        <img src="resources/new-project.jpg" alt="New Project" class="w-full h-48 object-cover rounded-lg mb-4">
        <h3 class="font-mono text-xl font-bold mb-2 text-blue-400">Project Name</h3>
        <p class="text-gray-400 mb-4">Project description...</p>
    </div>
    
    <div class="flex flex-wrap gap-2 mb-4">
        <span class="px-3 py-1 bg-blue-600 rounded-full text-sm">Python</span>
        <span class="px-3 py-1 bg-purple-600 rounded-full text-sm">Technology</span>
    </div>
    
    <div class="flex justify-between items-center">
        <a href="https://github.com/username/repo" target="_blank" class="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors">
            View on GitHub →
        </a>
        <span class="text-xs text-gray-500">Date</span>
    </div>
</div>
```

### 4. Updating Skills and Experience

**Skills Chart Data (in main.js):**
```javascript
const option = {
    series: [{
        data: [{
            value: [95, 90, 85, 88, 92, 80, 85, 87], // Update skill levels
            name: 'Current Level'
        }]
    }]
};
```

**Timeline Items (in index.html):**
Update education and experience sections with your information.

## Adding New Content

### 1. New Pages
1. Create new HTML file (e.g., `blog.html`)
2. Copy navigation structure from existing pages
3. Add page to navigation in all HTML files
4. Create specific JavaScript if needed

### 2. New Sections
1. Add HTML structure in appropriate page
2. Include CSS classes for styling
3. Add JavaScript for interactivity
4. Update scroll animations if needed

### 3. New Interactive Features
1. Plan the interaction design
2. Choose appropriate libraries
3. Implement with performance in mind
4. Test across devices

## Technical Details

### Performance Optimizations

**1. Image Optimization**
- Use appropriate image formats (WebP when possible)
- Compress images without quality loss
- Lazy loading for below-fold images
- Proper sizing for different devices

**2. JavaScript Performance**
- Debounced scroll events
- Intersection Observer for animations
- Efficient DOM manipulation
- Minimize library usage

**3. CSS Performance**
- Use CSS transforms for animations
- Avoid layout-triggering properties
- Optimize selectors
- Use CSS Grid and Flexbox efficiently

### Responsive Design

**Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

**Responsive Features:**
- Flexible grid layouts
- Scalable typography
- Touch-friendly interactions
- Optimized images

### Accessibility

**Features Implemented:**
- Semantic HTML structure
- Alt text for images
- Proper heading hierarchy
- Keyboard navigation support
- Sufficient color contrast
- Focus indicators

**Testing:**
- Use screen readers
- Keyboard-only navigation
- Color contrast checkers
- WAVE or axe tools

## Troubleshooting

### Common Issues

**1. Animations Not Working**
- Check library loading order
- Verify element selectors
- Check for JavaScript errors
- Ensure proper initialization

**2. Styling Issues**
- Verify CSS custom properties
- Check for conflicting styles
- Ensure proper class naming
- Test across browsers

**3. Performance Issues**
- Profile with DevTools
- Check for memory leaks
- Optimize animations
- Reduce particle count

**4. Responsive Problems**
- Test on actual devices
- Check viewport meta tag
- Verify CSS breakpoints
- Test touch interactions

### Browser Compatibility

**Supported Browsers:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Fallbacks:**
- CSS custom properties
- Grid and Flexbox
- ES6+ features
- Animation libraries

### Deployment Considerations

**Static Hosting:**
- Works on any static host
- No server-side requirements
- CDN friendly
- Easy to deploy

**Optimization:**
- Minify CSS and JavaScript
- Optimize images
- Enable compression
- Use appropriate caching headers

## Future Enhancements

### Potential Additions
1. **Blog Section** - Technical articles and thoughts
2. **Project Demos** - Interactive project showcases
3. **Resume Download** - PDF generation
4. **Dark/Light Toggle** - Theme switching
5. **Language Support** - Internationalization
6. **CMS Integration** - Content management
7. **Analytics** - Visitor tracking
8. **SEO Optimization** - Meta tags and structured data

### Advanced Features
1. **Progressive Web App** - Offline support
2. **Advanced Animations** - WebGL effects
3. **Real-time Updates** - WebSocket integration
4. **API Integration** - Dynamic content
5. **Advanced Filtering** - Multi-criteria search

## Conclusion

This portfolio website provides a solid foundation for showcasing your AI/ML expertise. The modular architecture makes it easy to customize and extend. Follow the guide to personalize the content, design, and functionality to match your preferences and professional goals.

Remember to:
- Keep content updated
- Test regularly
- Optimize for performance
- Maintain accessibility standards
- Backup your work

For questions or issues, refer to the troubleshooting section or consult the documentation for the specific libraries used.