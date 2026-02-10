# Onimix Tech - Job Portal Website

A professional job portal website for Onimix Tech, designed to connect job seekers with employers across Nigeria.

## Features

### Homepage
- Hero section with job search functionality
- Job categories (IT, Education, Government, Remote, Freelance, Healthcare)
- Featured jobs section
- Latest job listings
- Statistics section
- Fully responsive design

### Job Listings Page
- Browse all available jobs
- Advanced filtering by category, job type, and location
- Search functionality
- Pagination for easy navigation
- Job count display

### Job Details Page
- Comprehensive job information
- Job description, requirements, and responsibilities
- Application details and deadline
- Similar jobs recommendations
- Direct application via email

### Admin Page
- Simple job posting form
- Add new job listings
- Mark jobs as featured
- Set application deadlines
- Success confirmation

### About Page
- Company mission and vision
- Core values
- Why choose Onimix Tech
- Company commitment

### Contact Page
- Contact form
- Office location and contact details
- Business hours
- Social media links
- FAQ section

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox and grid
- **JavaScript** - Interactive functionality
- **Font Awesome** - Icons
- **Responsive Design** - Mobile-first approach

## File Structure

```
onimixtech/
├── index.html              # Homepage
├── jobs.html               # Job listings page
├── job-details.html        # Job details page
├── admin.html              # Admin/Post job page
├── about.html              # About page
├── contact.html            # Contact page
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   ├── data.js            # Job data and data functions
│   ├── main.js            # Homepage functionality
│   ├── jobs.js            # Jobs listing functionality
│   ├── job-details.js     # Job details functionality
│   ├── admin.js           # Admin page functionality
│   └── contact.js         # Contact form functionality
└── README.md              # Project documentation
```

## Getting Started

1. Clone or download the repository
2. Open `index.html` in a web browser
3. No server setup required - runs entirely in the browser

## Usage

### For Job Seekers
1. Visit the homepage
2. Browse jobs by category or use the search function
3. Click on any job to view full details
4. Apply directly via the provided email address

### For Employers
1. Navigate to the "Post Job" page
2. Fill in the job posting form
3. Submit to add the job to the listings

### Navigation
- **Home** - Main landing page
- **Browse Jobs** - View all job listings with filters
- **About Us** - Learn about Onimix Tech
- **Contact** - Get in touch with the team
- **Post Job** - Add new job listings

## Features Highlights

### Responsive Design
- Mobile-friendly navigation
- Adaptive layouts for all screen sizes
- Touch-friendly interface

### Search & Filter
- Keyword search
- Location-based filtering
- Category filtering
- Job type filtering

### User Experience
- Clean, modern design
- Intuitive navigation
- Fast loading times
- Accessible interface

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Customization

### Colors
Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #1e40af;
    --accent-color: #10b981;
    /* ... */
}
```

### Job Data
Add or modify jobs in `js/data.js` in the `jobsData` array.

### Contact Information
Update contact details in the footer and contact page HTML files.

## Future Enhancements

- Backend integration for persistent data storage
- User authentication for job seekers and employers
- Resume upload functionality
- Email notifications
- Advanced search with salary range filters
- Job application tracking
- Employer dashboard

## Credits

**Developed for:** Onimix Tech  
**Design Inspiration:** Modern Nigerian job portals  
**Icons:** Font Awesome  

## License

© 2026 Onimix Tech. All rights reserved.

## Support

For support or inquiries, contact:
- Email: info@onimixtech.com
- Phone: +234 800 000 0000

---

**Note:** This is a frontend-only implementation. For production use, integrate with a backend system for data persistence and user management.