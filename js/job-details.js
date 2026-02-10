// JavaScript for Job Details Page

document.addEventListener('DOMContentLoaded', function() {
    // Get job ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const jobId = urlParams.get('id');
    
    if (jobId) {
        loadJobDetails(jobId);
        loadSimilarJobs(jobId);
    } else {
        document.getElementById('jobDetailsContainer').innerHTML = '<p>Job not found.</p>';
    }
});

// Load job details
function loadJobDetails(jobId) {
    const job = getJobById(jobId);
    
    if (!job) {
        document.getElementById('jobDetailsContainer').innerHTML = '<p>Job not found.</p>';
        return;
    }
    
    const detailsHTML = `
        <div class="job-header">
            <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; gap: 1rem;">
                <div>
                    <h1 class="job-title">${job.title}</h1>
                    <p class="job-company">${job.company}</p>
                </div>
                ${job.featured ? '<span class="tag featured" style="font-size: 1rem; padding: 0.5rem 1rem;">Featured</span>' : ''}
            </div>
            <div class="job-details-meta">
                <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                <span><i class="fas fa-briefcase"></i> ${job.type}</span>
                <span><i class="fas fa-money-bill-wave"></i> ${job.salary}</span>
                <span><i class="fas fa-tag"></i> ${job.category}</span>
                <span><i class="fas fa-clock"></i> Posted ${daysAgo(job.postedDate)}</span>
            </div>
        </div>
        
        <div class="job-section">
            <h3>Job Description</h3>
            <p>${job.description}</p>
        </div>
        
        <div class="job-section">
            <h3>Requirements</h3>
            <ul>
                ${job.requirements.map(req => `<li>${req}</li>`).join('')}
            </ul>
        </div>
        
        <div class="job-section">
            <h3>Responsibilities</h3>
            <ul>
                ${job.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
            </ul>
        </div>
        
        <div class="job-section">
            <h3>Application Details</h3>
            <p><strong>Application Email:</strong> <a href="mailto:${job.applicationEmail}">${job.applicationEmail}</a></p>
            ${job.deadline ? `<p><strong>Application Deadline:</strong> ${formatDate(job.deadline)}</p>` : ''}
        </div>
        
        <div class="apply-section">
            <h3>Interested in this position?</h3>
            <p>Send your CV and cover letter to the email address above.</p>
            <a href="mailto:${job.applicationEmail}?subject=Application for ${encodeURIComponent(job.title)}" class="btn-primary">
                <i class="fas fa-envelope"></i> Apply Now
            </a>
        </div>
    `;
    
    document.getElementById('jobDetailsContainer').innerHTML = detailsHTML;
}

// Load similar jobs
function loadSimilarJobs(jobId) {
    const currentJob = getJobById(jobId);
    if (!currentJob) return;
    
    const similarJobs = getAllJobs()
        .filter(job => job.id !== parseInt(jobId) && job.category === currentJob.category)
        .slice(0, 3);
    
    const similarJobsContainer = document.getElementById('similarJobs');
    
    if (similarJobs.length === 0) {
        similarJobsContainer.innerHTML = '<p>No similar jobs found.</p>';
        return;
    }
    
    similarJobsContainer.innerHTML = similarJobs.map(job => `
        <div class="job-item" onclick="viewJob(${job.id})">
            <div class="job-info">
                <h3>${job.title}</h3>
                <p class="company-name">${job.company}</p>
                <div class="job-details-inline">
                    <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                    <span><i class="fas fa-briefcase"></i> ${job.type}</span>
                    <span><i class="fas fa-money-bill-wave"></i> ${job.salary}</span>
                </div>
            </div>
            <div class="job-actions">
                <button class="btn-primary" onclick="event.stopPropagation(); viewJob(${job.id})">View Details</button>
            </div>
        </div>
    `).join('');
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