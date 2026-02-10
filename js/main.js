// Main JavaScript for Onimix Tech Job Portal

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }

    // Load featured jobs on homepage
    if (document.getElementById('featuredJobs')) {
        loadFeaturedJobs();
    }

    // Load latest jobs on homepage
    if (document.getElementById('latestJobs')) {
        loadLatestJobs();
    }
});

// Load featured jobs
function loadFeaturedJobs() {
    const featuredJobsContainer = document.getElementById('featuredJobs');
    const featuredJobs = getFeaturedJobs();
    
    if (featuredJobs.length === 0) {
        featuredJobsContainer.innerHTML = '<p>No featured jobs available at the moment.</p>';
        return;
    }
    
    featuredJobsContainer.innerHTML = featuredJobs.map(job => `
        <div class="job-card" onclick="viewJob(${job.id})">
            <div class="job-card-header">
                <div>
                    <h3>${job.title}</h3>
                    <p class="company-name">${job.company}</p>
                </div>
                <span class="tag featured">Featured</span>
            </div>
            <div class="job-meta">
                <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                <span><i class="fas fa-briefcase"></i> ${job.type}</span>
                <span><i class="fas fa-money-bill-wave"></i> ${job.salary}</span>
            </div>
            <p>${job.description.substring(0, 120)}...</p>
            <div class="job-tags">
                <span class="tag">${job.category}</span>
                <span class="tag">${job.type}</span>
            </div>
        </div>
    `).join('');
}

// Load latest jobs
function loadLatestJobs() {
    const latestJobsContainer = document.getElementById('latestJobs');
    const latestJobs = getLatestJobs(6);
    
    if (latestJobs.length === 0) {
        latestJobsContainer.innerHTML = '<p>No jobs available at the moment.</p>';
        return;
    }
    
    latestJobsContainer.innerHTML = latestJobs.map(job => `
        <div class="job-item" onclick="viewJob(${job.id})">
            <div class="job-info">
                <h3>${job.title}</h3>
                <p class="company-name">${job.company}</p>
                <div class="job-details-inline">
                    <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                    <span><i class="fas fa-briefcase"></i> ${job.type}</span>
                    <span><i class="fas fa-money-bill-wave"></i> ${job.salary}</span>
                    <span><i class="fas fa-tag"></i> ${job.category}</span>
                </div>
            </div>
            <div class="job-actions">
                <button class="btn-primary" onclick="event.stopPropagation(); viewJob(${job.id})">View Details</button>
            </div>
        </div>
    `).join('');
}

// Search jobs function
function searchJobs() {
    const keyword = document.getElementById('searchKeyword').value;
    const location = document.getElementById('searchLocation').value;
    
    // Store search parameters in sessionStorage
    sessionStorage.setItem('searchKeyword', keyword);
    sessionStorage.setItem('searchLocation', location);
    
    // Redirect to jobs page
    window.location.href = 'jobs.html';
}

// Filter by category
function filterByCategory(category) {
    sessionStorage.setItem('filterCategory', category);
    window.location.href = 'jobs.html';
}

// View job details
function viewJob(jobId) {
    window.location.href = `job-details.html?id=${jobId}`;
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Calculate days ago
function daysAgo(dateString) {
    const today = new Date();
    const postDate = new Date(dateString);
    const diffTime = Math.abs(today - postDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
}