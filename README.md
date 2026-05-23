# Professional Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, JavaScript, and Bootstrap. Perfect for showcasing your professional skills, projects, and experience.

## 🌟 Features

- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations** - Beautiful scroll animations and transitions
- **Dark Mode Support** - Optional dark mode toggle (can be enabled in script.js)
- **Modern Gradient Design** - Eye-catching gradients and visual effects
- **Sticky Navigation** - Easy navigation with smooth scrolling
- **Project Showcase** - Highlight your best work with project cards
- **Skills Display** - Organized skill categories with hover effects
- **Timeline** - Experience and education timeline
- **Contact Form** - Functional contact form (ready for email integration)
- **Social Links** - Quick links to your social media profiles
- **Scroll to Top Button** - Quick navigation back to top

## 📁 Project Structure

```
portfolio-site/
├── index.html      # Main HTML file
├── styles.css      # Styling and animations
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code, Sublime Text, etc.)
- Optional: Node.js and a local server (like Live Server extension)

### Installation

1. **Clone or Download** the repository
2. **Open** the project folder in your code editor
3. **Open** `index.html` in your browser or use a local server

### Using Live Server (Recommended)

If you're using VS Code:
1. Install the "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 🎨 Customization Guide

### Update Personal Information

Edit the following in `index.html`:

#### 1. **Name & Title** (Hero Section)
```html
<h1 class="display-4 fw-bold mb-3">Your Name</h1>
<p class="lead mb-4">Data Analyst | Problem Solver | Insights Finder</p>
```

#### 2. **Profile Images**
Replace the placeholder URLs:
```html
<img src="https://via.placeholder.com/300" alt="Profile">
```
Replace with your own image URL or local path.

#### 3. **About Section**
Update your bio, skills, and add your CV link:
```html
<a href="https://drive.google.com/file/d/YOUR_CV_ID/view" class="btn btn-primary">
```

#### 4. **Social Links**
Update your social media URLs:
```html
<a href="https://linkedin.com/in/yourprofile" target="_blank">
```

#### 5. **Skills**
Update your skills in the Skills Section:
```html
<ul class="skill-list">
    <li>Your Skill 1</li>
    <li>Your Skill 2</li>
</ul>
```

#### 6. **Experience & Education**
Update your timeline information:
```html
<h5>Your Job Title</h5>
<p class="text-muted mb-1">Company Name | Year - Year</p>
<p>Your achievement or description</p>
```

#### 7. **Projects**
Add your project details:
```html
<h4>Project Title</h4>
<p class="text-muted mb-2">Project Category | Tools Used</p>
<p>Project description...</p>
```

#### 8. **Contact Information**
Update the contact details:
```html
<input type="email" class="form-control" id="email" required>
```

## 🔧 Advanced Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #0d6efd;
    --secondary-color: #6c757d;
    --success-color: #198754;
    /* ... */
}
```

### Fonts
To use a different font, add to the `<head>` section in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

Then update `styles.css`:
```css
body {
    font-family: 'Your Font', sans-serif;
}
```

### Enable Dark Mode
In `script.js`, uncomment this line at the end:
```javascript
initDarkMode();
```

### Email Integration

#### Option 1: EmailJS (Recommended)
1. Sign up at [EmailJS](https://www.emailjs.com/)
2. In `script.js`, find the EmailJS section
3. Add your credentials:
```javascript
emailjs.init('YOUR_PUBLIC_KEY_HERE');
```
4. Update the `templateParams` with your email template

#### Option 2: Third-party Services
- **Formspree** - Simple form backend
- **Basin** - Easy form handling
- **Netlify Forms** - If hosting on Netlify

### Animations
Customize animations in `styles.css`:
```css
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
```

## 🚀 Deployment

### 1. **GitHub Pages** (Free)
1. Create a GitHub repository
2. Upload your files
3. Enable GitHub Pages in repository settings
4. Your site will be live at `https://yourusername.github.io/repository-name`

### 2. **Netlify** (Free)
1. Sign up at [Netlify](https://www.netlify.com/)
2. Drag and drop your project folder
3. Your site will be live instantly

### 3. **Vercel** (Free)
1. Sign up at [Vercel](https://vercel.com/)
2. Import your GitHub repository
3. Deploy with one click

### 4. **Your Own Hosting**
1. Get a domain and hosting
2. Upload files via FTP
3. Configure your domain settings

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📦 Dependencies

- **Bootstrap 5.3.0** - CSS Framework
- **Bootstrap Icons** - Icon library
- All other functionality uses vanilla JavaScript

## 🎯 Performance Tips

1. **Optimize Images**
   - Use tools like TinyPNG to compress images
   - Use WebP format for better compression

2. **Lazy Loading**
   - Images are lazy-loaded using Intersection Observer
   - Add `data-src` attribute to images for lazy loading

3. **Minification**
   - Minify CSS and JavaScript for production
   - Use tools like UglifyJS or CSSNano

4. **Content Delivery Network**
   - Bootstrap and icons are loaded from CDN
   - Consider moving images to a CDN for faster loading

## 🐛 Troubleshooting

### Navigation links not working?
- Ensure all section IDs match the href values
- Check browser console for JavaScript errors

### Styles not applying?
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Check if CSS file is properly linked

### Images not showing?
- Verify image paths are correct
- Check if images are actually in the folder
- Use absolute URLs for web images

### Form not submitting?
- Enable email service (EmailJS, Formspree, etc.)
- Check browser console for errors
- Verify form field IDs are correct

## 📚 Resources

- [Bootstrap Documentation](https://getbootstrap.com/docs/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Can I Use](https://caniuse.com/) - Browser compatibility

## 📄 License

This portfolio template is free to use and modify for personal or commercial projects.

## 💡 Tips for Success

1. **Keep it Clean** - Avoid clutter, maintain whitespace
2. **Update Regularly** - Keep your portfolio fresh with recent work
3. **High-Quality Content** - Use professional photos and descriptions
4. **Mobile First** - Test on mobile devices before deploying
5. **SEO Optimization** - Add meta tags and descriptions
6. **Fast Loading** - Optimize images and minimize code

## 🤝 Contributing

Feel free to customize and improve this template for your needs!

## 📞 Support

For questions or issues, check the troubleshooting section or refer to the official documentation of Bootstrap and other technologies used.

---

**Happy Portfolio Building! 🎉**
