// JavaScript for Admin Page - Job Posting

document.addEventListener('DOMContentLoaded', function() {
    const jobPostForm = document.getElementById('jobPostForm');
    
    if (jobPostForm) {
        jobPostForm.addEventListener('submit', handleJobSubmit);
    }
});

// Handle job form submission
function handleJobSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    
    // Create job object
    const newJob = {
        title: formData.get('jobTitle'),
        company: formData.get('company'),
        category: formData.get('category'),
        type: formData.get('jobType'),
        location: formData.get('location'),
        salary: formData.get('salary') || 'Negotiable',
        description: formData.get('description'),
        requirements: formData.get('requirements').split('\n').filter(req => req.trim() !== ''),
        responsibilities: formData.get('responsibilities').split('\n').filter(resp => resp.trim() !== ''),
        applicationEmail: formData.get('applicationEmail'),
        deadline: formData.get('deadline') || null,
        featured: formData.get('featured') === 'on',
        postedDate: new Date().toISOString().split('T')[0]
    };
    
    // Validate required fields
    if (!newJob.title || !newJob.company || !newJob.category || !newJob.type || 
        !newJob.location || !newJob.description || !newJob.applicationEmail) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Save job
    const savedJob = saveJob(newJob);
    
    // Show success message
    document.querySelector('.job-post-form').style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';
    
    // Scroll to success message
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    console.log('Job posted successfully:', savedJob);
}

// Reset form
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('jobPostForm');
    if (form) {
        form.addEventListener('reset', function() {
            setTimeout(() => {
                document.querySelector('.job-post-form').style.display = 'flex';
                document.getElementById('successMessage').style.display = 'none';
            }, 100);
        });
    }
});