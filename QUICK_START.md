# 🚀 Quick Start Guide

## What You've Received

Your portfolio website consists of 5 main files:

1. **index.html** - Main structure and content
2. **styles.css** - Styling and animations
3. **script.js** - Interactive features
4. **config.json** - Configuration data (for reference)
5. **README.md** - Full documentation

## First Steps (5 Minutes)

### Step 1: View Your Site
1. Open `index.html` in your browser
2. You should see a beautiful portfolio website!

### Step 2: Replace Your Information
Edit these sections in `index.html`:

#### Your Name & Title (Line 79)
```html
<h1 class="display-4 fw-bold mb-3">Your Name</h1>
<p class="lead mb-4">Your Title | Your Specialty</p>
```

#### Your Profile Image (Lines 75 & 113)
```html
<img src="YOUR_IMAGE_URL_HERE" alt="Profile">
```

#### Your About Section (Lines 123-135)
```html
<h3 class="mb-3">Hello, I'm Your Name!</h3>
<p class="mb-3">Your bio here...</p>
```

#### Your Skills (Lines 164-185)
```html
<li>Your Skill</li>
```

#### Your Projects (Lines 233-301)
Update project titles, descriptions, and links

#### Your Contact Info (Lines 327-355)
```html
<a href="https://linkedin.com/in/YOUR_PROFILE">
<a href="mailto:YOUR_EMAIL@example.com">
```

## Optional Customizations

### Add Your Logo or Brand Colors
In `styles.css`, find the `:root` section and update colors:
```css
--primary-color: #YourColor;
```

### Change Font
Add Google Fonts to `index.html` `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

### Enable Dark Mode
In `script.js`, uncomment this line:
```javascript
initDarkMode();
```

### Add Email Functionality
1. Sign up at [EmailJS.com](https://www.emailjs.com/)
2. Follow their setup guide
3. Uncomment the EmailJS code in `script.js`

## Deployment Options (Choose One)

### Option 1: GitHub Pages (Recommended - Free)
1. Create a GitHub account
2. Create a new repository named `portfolio`
3. Upload your files
4. Go to Settings → Pages → Select main branch
5. Your site is live at `https://yourusername.github.io/portfolio`

### Option 2: Netlify (Easy - Free)
1. Go to [Netlify.com](https://www.netlify.com/)
2. Sign up with GitHub
3. Click "New site from Git"
4. Select your repository
5. Done! It deploys automatically

### Option 3: Vercel (Fast - Free)
1. Go to [Vercel.com](https://vercel.com/)
2. Import your GitHub repository
3. Click Deploy
4. Done!

## Customization Checklist

- [ ] Updated your name and title
- [ ] Added your profile image
- [ ] Updated your bio/about section
- [ ] Added your skills
- [ ] Updated experience/education
- [ ] Added your projects
- [ ] Updated social media links
- [ ] Updated contact email
- [ ] Changed colors if desired
- [ ] Tested on mobile
- [ ] Deployed online

## Troubleshooting

**Site looks broken?**
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Check browser console for errors (F12)

**Images not showing?**
- Use full URLs (https://...)
- Check if links are still valid

**Navigation not working?**
- Ensure section IDs match nav links
- Check for typos in href attributes

**Want to add more sections?**
- Copy a project card and modify
- Add new section ID to navigation

## Next Steps

1. **Add More Projects** - Copy the project card HTML and update
2. **Add Blog Section** - Create a new section with blog posts
3. **Add Testimonials** - Add a section with client quotes
4. **Setup Analytics** - Add Google Analytics tracking
5. **SEO Optimization** - Add meta tags and descriptions
6. **Custom Domain** - Set up a personal domain name

## File Locations

```
portfolio-site/
├── 📄 index.html (Edit your content here)
├── 🎨 styles.css (Edit colors/fonts here)
├── ⚙️ script.js (Edit functionality here)
├── ⚙️ config.json (Reference data - optional)
└── 📖 README.md (Full documentation)
```

## Common Changes

### Change Hero Background Gradient
In `styles.css`, find `.hero-section`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add New Skill Category
In `index.html`, duplicate a skill card and update:
```html
<div class="col-lg-4 mb-4">
    <div class="skill-card">
        <h4 class="mb-3"><i class="bi bi-code-square me-2"></i>Your Category</h4>
        <ul class="skill-list">
            <li>Skill 1</li>
            <li>Skill 2</li>
        </ul>
    </div>
</div>
```

### Customize Button Colors
In `styles.css`, find `.btn-primary`:
```css
.btn-primary {
    background-color: your-color;
}
```

## Resources

- **Bootstrap Docs:** https://getbootstrap.com/docs/
- **Bootstrap Icons:** https://icons.getbootstrap.com/
- **Color Picker:** https://htmlcolorcodes.com/
- **Font Selector:** https://fonts.google.com/

## Support

All code is well-commented. Check the HTML comments for quick guidance on what each section does!

---

**You're all set! Start customizing and share your amazing portfolio! 🎉**
