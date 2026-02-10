// JavaScript for Jobs Listing Page

let allJobs = [];
let filteredJobs = [];
let currentPage = 1;
const jobsPerPage = 10;

document.addEventListener('DOMContentLoaded', function() {
    allJobs = getAllJobs();
    
    // Check for search parameters from homepage
    const searchKeyword = sessionStorage.getItem('searchKeyword');
    const searchLocation = sessionStorage.getItem('searchLocation');
    const filterCategory = sessionStorage.getItem('filterCategory');
    
    if (searchKeyword || searchLocation) {
        document.getElementById('searchInput').value = searchKeyword || '';
        filteredJobs = searchJobsData(searchKeyword, searchLocation);
        sessionStorage.removeItem('searchKeyword');
        sessionStorage.removeItem('searchLocation');
    } else if (filterCategory) {
        filteredJobs = getJobsByCategory(filterCategory);
        // Check the appropriate category checkbox
        const checkboxes = document.querySelectorAll('.filter-group input[type="checkbox"]');
        checkboxes.forEach(cb => {
            if (cb.value === filterCategory) {
                cb.checked = true;
            }
        });
        sessionStorage.removeItem('filterCategory');
    } else {
        filteredJobs = [...allJobs];
    }
    
    displayJobs();
    updateJobCount();
});

// Display jobs with pagination
function displayJobs() {
    const jobsList = document.getElementById('allJobsList');
    const startIndex = (currentPage - 1) * jobsPerPage;
    const endIndex = startIndex + jobsPerPage;
    const jobsToDisplay = filteredJobs.slice(startIndex, endIndex);
    
    if (jobsToDisplay.length === 0) {
        jobsList.innerHTML = '<p style="text-align: center; padding: 2rem; color: #6b7280;">No jobs found matching your criteria.</p>';
        document.getElementById('pagination').innerHTML = '';
        return;
    }
    
    jobsList.innerHTML = jobsToDisplay.map(job => `
        <div class="job-item" onclick="viewJob(${job.id})">
            <div class="job-info">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <h3>${job.title}</h3>
                        <p class="company-name">${job.company}</p>
                    </div>
                    ${job.featured ? '<span class="tag featured">Featured</span>' : ''}
                </div>
                <div class="job-details-inline">
                    <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                    <span><i class="fas fa-briefcase"></i> ${job.type}</span>
                    <span><i class="fas fa-money-bill-wave"></i> ${job.salary}</span>
                    <span><i class="fas fa-tag"></i> ${job.category}</span>
                    <span><i class="fas fa-clock"></i> ${daysAgo(job.postedDate)}</span>
                </div>
                <p style="margin-top: 0.5rem; color: #6b7280;">${job.description.substring(0, 150)}...</p>
            </div>
            <div class="job-actions">
                <button class="btn-primary" onclick="event.stopPropagation(); viewJob(${job.id})">View Details</button>
            </div>
        </div>
    `).join('');
    
    displayPagination();
}

// Display pagination
function displayPagination() {
    const pagination = document.getElementById('pagination');
    const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    if (currentPage > 1) {
        paginationHTML += `<button onclick="changePage(${currentPage - 1})"><i class="fas fa-chevron-left"></i></button>`;
    }
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            paginationHTML += `<button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            paginationHTML += '<button disabled>...</button>';
        }
    }
    
    // Next button
    if (currentPage < totalPages) {
        paginationHTML += `<button onclick="changePage(${currentPage + 1})"><i class="fas fa-chevron-right"></i></button>`;
    }
    
    pagination.innerHTML = paginationHTML;
}

// Change page
function changePage(page) {
    currentPage = page;
    displayJobs();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Apply filters
function applyFilters() {
    const categoryCheckboxes = document.querySelectorAll('.filter-group input[value="IT"], .filter-group input[value="Education"], .filter-group input[value="Government"], .filter-group input[value="Remote"], .filter-group input[value="Freelance"], .filter-group input[value="Healthcare"]');
    const typeCheckboxes = document.querySelectorAll('.filter-group input[value="Full-time"], .filter-group input[value="Part-time"], .filter-group input[value="Contract"], .filter-group input[value="Internship"]');
    const locationCheckboxes = document.querySelectorAll('.filter-group input[value="Lagos"], .filter-group input[value="Abuja"], .filter-group input[value="Port Harcourt"], .filter-group input[value="Ibadan"]');
    
    const selectedCategories = Array.from(categoryCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    const selectedTypes = Array.from(typeCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    const selectedLocations = Array.from(locationCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    filteredJobs = allJobs.filter(job => {
        const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(job.category);
        const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(job.type);
        const locationMatch = selectedLocations.length === 0 || selectedLocations.includes(job.location);
        
        return categoryMatch && typeMatch && locationMatch;
    });
    
    currentPage = 1;
    displayJobs();
    updateJobCount();
}

// Reset filters
function resetFilters() {
    const checkboxes = document.querySelectorAll('.filter-group input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);
    document.getElementById('searchInput').value = '';
    
    filteredJobs = [...allJobs];
    currentPage = 1;
    displayJobs();
    updateJobCount();
}

// Search jobs inline
function searchJobsInline() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    filteredJobs = allJobs.filter(job => {
        return job.title.toLowerCase().includes(searchTerm) ||
               job.company.toLowerCase().includes(searchTerm) ||
               job.description.toLowerCase().includes(searchTerm) ||
               job.location.toLowerCase().includes(searchTerm);
    });
    
    // Apply existing filters
    applyFilters();
}

// Update job count
function updateJobCount() {
    document.getElementById('jobsCount').textContent = filteredJobs.length;
}

// View job details
function viewJob(jobId) {
    window.location.href = `job-details.html?id=${jobId}`;
}

// Calculate days ago (imported from main.js logic)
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