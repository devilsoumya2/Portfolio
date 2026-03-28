# 🎨 Quick Customization Guide

This guide shows you exactly where to edit the portfolio to make it your own.

## 📝 Quick Changes

### 1. Name & Title
**File**: `index.html`

Find and replace:
- `"Alex Chen"` → Your Name
- `"Computer Science Student | Full-Stack Developer"` → Your Title
- `"hello@alexchen.dev"` → Your Email
- `"+1 (234) 567-8900"` → Your Phone
- `"San Francisco, CA"` → Your Location

**Lines to edit**: Look for these in the HTML

### 2. About Section
**File**: `index.html`
**Section**: `<section id="about">`

Replace the paragraphs with your bio. Update:
- `"I'm a passionate final-year Computer Science student..."` → Your bio
- Timeline items and dates
- Stats: "10+", "2+", "50+" → Your numbers

### 3. Skills Section
**File**: `index.html`
**Section**: `<section id="skills">`

For each skill, find this pattern:
```html
<div class="skill-item">
    <div class="skill-header">
        <span class="skill-name">HTML/CSS</span>
        <span class="skill-level">95%</span>
    </div>
    <div class="progress-bar">
        <div class="progress-fill" style="width: 95%"></div>
    </div>
</div>
```

**Change**:
- `HTML/CSS` → Your skill name
- `95%` → Your proficiency level
- `style="width: 95%"` → Same as proficiency level

**Important**: Keep the width value the same as the percentage!

### 4. Projects Section
**File**: `index.html`
**Section**: `<section id="projects">`

For each project:
```html
<div class="project-card" data-category="fullstack">
    <div class="project-image">...</div>
    <div class="project-content">
        <h3 class="project-title">E-Commerce Platform</h3>
        <p class="project-description">...</p>
        <div class="project-tech">
            <span class="tech-tag">React</span>
            <span class="tech-tag">Node.js</span>
        </div>
    </div>
</div>
```

**Change**:
- `data-category="fullstack"` → `fullstack`, `web`, or `design`
- `E-Commerce Platform` → Your project name
- Description text
- Tech tags (remove/add as needed)
- Project stats

### 5. Colors & Theme
**File**: `styles.css`
**Lines**: 1-30 (CSS variables)

```css
:root {
    --primary-color: #00d4ff;      /* Cyan - main accent */
    --secondary-color: #7c3aed;    /* Purple - secondary accent */
    --tertiary-color: #ff006e;     /* Pink - error/warning */
    --accent-color: #06ffa5;       /* Green - success */
}
```

**Pick your colors**:
- Hex colors: Use any color in #RRGGBB format
- Suggestions:
  - Professional Blue: #0066FF
  - Modern Pink: #FF0080
  - Trendy Purple: #9D00FF
  - Tech Green: #00FF88

### 6. Social Links
**File**: `index.html`
**Find**: `<div class="social-icons">`

Replace URLs:
```html
<a href="https://github.com/YOUR_USERNAME" class="social-icon">
<a href="https://linkedin.com/in/YOUR_PROFILE" class="social-icon">
<a href="https://twitter.com/YOUR_USERNAME" class="social-icon">
```

### 7. Navigation Links
**File**: `index.html`
**Find**: `<ul class="nav-menu">`

Add/remove sections:
```html
<li><a href="#home" class="nav-link">Home</a></li>
<li><a href="#about" class="nav-link">About</a></li>
<li><a href="#blog" class="nav-link">Blog</a></li>  <!-- New item -->
```

Then create the corresponding section:
```html
<section id="blog" class="blog">
    <!-- Your content -->
</section>
```

## 🖼️ Adding Project Images

Instead of placeholders, add real images:

1. Save your images in the portfolio folder
2. In HTML, find the project-placeholder div
3. Replace it with:
```html
<img src="project-image.jpg" alt="Project name" style="width: 100%; height: 100%; object-fit: cover;">
```

## 🌈 Dark & Light Theme

The portfolio automatically supports both themes. Colors for light theme are defined in:

**File**: `styles.css`
**Find**: `body.light-theme`

To customize light mode colors:
```css
body.light-theme {
    --bg-primary: #ffffff;
    --text-primary: #0a0e27;
    /* Update other colors */
}
```

## 📧 Making the Contact Form Work

Currently, the form shows success/error locally. To actually send emails:

### Option 1: FormSubmit.co (Easiest)
1. Go to https://formsubmit.co
2. Enter your email
3. Replace the form action:
```html
<form action="https://formsubmit.co/YOUR_EMAIL@example.com" method="POST">
```

### Option 2: Netlify Forms (If hosting on Netlify)
Add attribute to form:
```html
<form netlify>
```

### Option 3: Custom Backend
Update in `script.js`:
```javascript
const data = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
};

fetch('YOUR_BACKEND_URL/send-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
});
```

## 🎯 Animations & Effects

### Disable Particles
**File**: `script.js`
**Find**: `createParticles();`
**Change to**: `// createParticles(); // Disabled`

### Change Animation Speed
**File**: `styles.css`
**Find**: `--transition-normal: 0.3s ease;`
**Change**: `0.3s` to `0.6s` (slower) or `0.1s` (faster)

### Adjust Hero Title Animation Speed
**File**: `styles.css`
**Find**: `animation: gradient-shift 6s ease infinite;`
**Change**: `6s` to your preferred duration

## 📱 Responsive Design Changes

The portfolio is mobile-first. Media queries are at the bottom of `styles.css`:

```css
@media (max-width: 768px) {
    /* Mobile adjustments */
}
```

Edit here to customize mobile appearance.

## 🔍 SEO & Meta Tags

**File**: `index.html`
**Find**: `<head>` section

Update:
```html
<title>Alex Chen | CS Student & Full-Stack Developer</title>
<!-- Add meta description -->
<meta name="description" content="Professional portfolio of Alex Chen, a CS student specializing in web development.">
<meta name="keywords" content="portfolio, developer, web developer, cs student">
<meta name="author" content="Alex Chen">
```

## 📊 Analytics

Add Google Analytics (optional):

```html
<!-- In <head> section -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

Replace `GA_MEASUREMENT_ID` with your actual ID from Google Analytics.

## ✅ Checklist Before Publishing

- [ ] Updated name and personal info
- [ ] Changed all colors (or kept them if you like!)
- [ ] Added your real projects
- [ ] Listed your real skills
- [ ] Updated social media links
- [ ] Set up contact form (FormSubmit or other)
- [ ] Added project images
- [ ] Tested on mobile
- [ ] Tested in different browsers
- [ ] Set up domain (optional)
- [ ] Added analytics (optional)
- [ ] Set up robots.txt and sitemap.xml (for SEO)

## 🚀 Quick Deploy

### Netlify (Recommended)
```bash
# 1. Create account at netlify.com
# 2. Connect GitHub or drag-drop folder
# 3. Done!
```

### GitHub Pages
```bash
# 1. Create repo: yourusername.github.io
# 2. Push files
# 3. Visit: yourusername.github.io
```

### Vercel
```bash
# 1. Create account at vercel.com
# 2. Import GitHub repo or deploy with CLI
# 3. Done!
```

## 🆘 Troubleshooting

**Issue**: Colors not changing
- Clear browser cache (Ctrl+Shift+Del)
- Hard refresh (Ctrl+F5)
- Check spelling of CSS variable names

**Issue**: Images not showing
- Check file path is correct
- Ensure image file exists in folder
- Use relative paths: `images/my-project.jpg`

**Issue**: Form not submitting
- Check browser console for errors (F12)
- Validate form submission backend
- Check email configuration

**Issue**: Animations not smooth
- Check browser hardware acceleration
- Reduce number of animations
- Check CSS transitions and animations

## 📚 Resources

- HTML Reference: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference
- CSS Reference: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference
- JavaScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide
- Color Picker: https://www.colorhexa.com/
- Favicon Generator: https://favicon.io/

---

**Need help?** Check the main README.md or examine the code comments in HTML/CSS/JS files!

Happy customizing! 🎉
