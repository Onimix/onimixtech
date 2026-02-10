// Sample job data for Onimix Tech Job Portal
const jobsData = [
    {
        id: 1,
        title: "Senior Software Engineer",
        company: "TechVision Nigeria Ltd",
        location: "Lagos",
        type: "Full-time",
        category: "IT",
        salary: "₦400,000 - ₦600,000",
        description: "We are seeking an experienced Senior Software Engineer to join our dynamic team. The ideal candidate will have strong expertise in modern web technologies and a passion for building scalable applications.",
        requirements: [
            "Bachelor's degree in Computer Science or related field",
            "5+ years of experience in software development",
            "Proficiency in JavaScript, React, and Node.js",
            "Experience with cloud platforms (AWS, Azure, or GCP)",
            "Strong problem-solving and communication skills",
            "Experience with Agile methodologies"
        ],
        responsibilities: [
            "Design and develop scalable web applications",
            "Lead technical discussions and code reviews",
            "Mentor junior developers",
            "Collaborate with cross-functional teams",
            "Ensure code quality and best practices",
            "Participate in system architecture decisions"
        ],
        applicationEmail: "careers@techvision.ng",
        deadline: "2026-03-15",
        postedDate: "2026-02-08",
        featured: true
    },
    {
        id: 2,
        title: "Mathematics Teacher",
        company: "Greenfield International School",
        location: "Abuja",
        type: "Full-time",
        category: "Education",
        salary: "₦150,000 - ₦250,000",
        description: "Greenfield International School is looking for a passionate and qualified Mathematics Teacher to join our academic team. The successful candidate will be responsible for teaching mathematics to secondary school students.",
        requirements: [
            "Bachelor's degree in Mathematics or Education",
            "Teaching certification (NCE, B.Ed, or equivalent)",
            "Minimum 2 years teaching experience",
            "Strong classroom management skills",
            "Excellent communication skills",
            "Proficiency in using educational technology"
        ],
        responsibilities: [
            "Prepare and deliver engaging mathematics lessons",
            "Assess and evaluate student performance",
            "Develop curriculum materials and lesson plans",
            "Maintain accurate student records",
            "Participate in school activities and meetings",
            "Provide extra support to struggling students"
        ],
        applicationEmail: "hr@greenfieldschool.ng",
        deadline: "2026-02-28",
        postedDate: "2026-02-07",
        featured: true
    },
    {
        id: 3,
        title: "Administrative Officer",
        company: "Federal Ministry of Education",
        location: "Abuja",
        type: "Full-time",
        category: "Government",
        salary: "₦180,000 - ₦280,000",
        description: "The Federal Ministry of Education is recruiting qualified candidates for the position of Administrative Officer. The role involves coordinating administrative activities and supporting ministry operations.",
        requirements: [
            "Bachelor's degree in Public Administration or related field",
            "Minimum 3 years of administrative experience",
            "Strong organizational and multitasking abilities",
            "Excellent written and verbal communication",
            "Proficiency in Microsoft Office Suite",
            "Knowledge of government procedures"
        ],
        responsibilities: [
            "Coordinate administrative activities",
            "Prepare reports and correspondence",
            "Manage office records and documentation",
            "Assist in policy implementation",
            "Liaise with other departments",
            "Support senior management"
        ],
        applicationEmail: "recruitment@education.gov.ng",
        deadline: "2026-03-10",
        postedDate: "2026-02-06",
        featured: false
    },
    {
        id: 4,
        title: "Digital Marketing Specialist",
        company: "BrandHub Agency",
        location: "Remote",
        type: "Full-time",
        category: "Remote",
        salary: "₦250,000 - ₦400,000",
        description: "BrandHub Agency is seeking a creative Digital Marketing Specialist to develop and execute digital marketing campaigns for our diverse client portfolio. This is a fully remote position.",
        requirements: [
            "Bachelor's degree in Marketing or related field",
            "3+ years of digital marketing experience",
            "Expertise in SEO, SEM, and social media marketing",
            "Experience with Google Analytics and marketing tools",
            "Strong analytical and creative skills",
            "Excellent project management abilities"
        ],
        responsibilities: [
            "Develop and implement digital marketing strategies",
            "Manage social media accounts and campaigns",
            "Create engaging content for various platforms",
            "Analyze campaign performance and optimize",
            "Conduct market research and competitor analysis",
            "Collaborate with design and content teams"
        ],
        applicationEmail: "jobs@brandhub.ng",
        deadline: "2026-03-20",
        postedDate: "2026-02-09",
        featured: true
    },
    {
        id: 5,
        title: "Freelance Content Writer",
        company: "ContentPro Nigeria",
        location: "Remote",
        type: "Contract",
        category: "Freelance",
        salary: "₦50,000 - ₦150,000",
        description: "ContentPro Nigeria is looking for talented freelance content writers to create high-quality articles, blog posts, and web content for various clients. Flexible working hours and project-based compensation.",
        requirements: [
            "Excellent writing and editing skills",
            "Portfolio of published work",
            "Ability to research and write on diverse topics",
            "Strong attention to detail",
            "Ability to meet deadlines",
            "Basic SEO knowledge is a plus"
        ],
        responsibilities: [
            "Write engaging and original content",
            "Research topics thoroughly",
            "Edit and proofread content",
            "Optimize content for SEO",
            "Meet project deadlines",
            "Communicate with clients and editors"
        ],
        applicationEmail: "writers@contentpro.ng",
        deadline: "2026-03-30",
        postedDate: "2026-02-10",
        featured: false
    },
    {
        id: 6,
        title: "Registered Nurse",
        company: "St. Mary's Hospital",
        location: "Port Harcourt",
        type: "Full-time",
        category: "Healthcare",
        salary: "₦180,000 - ₦300,000",
        description: "St. Mary's Hospital is seeking a compassionate and skilled Registered Nurse to provide quality patient care. The ideal candidate will have excellent clinical skills and a commitment to patient wellbeing.",
        requirements: [
            "Bachelor's degree in Nursing (B.NSc)",
            "Valid nursing license",
            "Minimum 2 years of clinical experience",
            "Strong clinical and assessment skills",
            "Excellent interpersonal skills",
            "Ability to work in a fast-paced environment"
        ],
        responsibilities: [
            "Provide direct patient care",
            "Administer medications and treatments",
            "Monitor patient vital signs",
            "Maintain accurate patient records",
            "Collaborate with healthcare team",
            "Educate patients and families"
        ],
        applicationEmail: "hr@stmaryshospital.ng",
        deadline: "2026-03-05",
        postedDate: "2026-02-05",
        featured: false
    },
    {
        id: 7,
        title: "Data Analyst",
        company: "DataInsights Ltd",
        location: "Lagos",
        type: "Full-time",
        category: "IT",
        salary: "₦300,000 - ₦450,000",
        description: "DataInsights Ltd is looking for a skilled Data Analyst to transform data into actionable insights. The successful candidate will work with large datasets and help drive business decisions.",
        requirements: [
            "Bachelor's degree in Statistics, Mathematics, or related field",
            "3+ years of data analysis experience",
            "Proficiency in SQL, Python, and Excel",
            "Experience with data visualization tools (Tableau, Power BI)",
            "Strong analytical and problem-solving skills",
            "Excellent communication skills"
        ],
        responsibilities: [
            "Analyze complex datasets",
            "Create data visualizations and reports",
            "Identify trends and patterns",
            "Develop predictive models",
            "Present findings to stakeholders",
            "Collaborate with business teams"
        ],
        applicationEmail: "careers@datainsights.ng",
        deadline: "2026-03-12",
        postedDate: "2026-02-08",
        featured: true
    },
    {
        id: 8,
        title: "Customer Service Representative",
        company: "GlobalTel Communications",
        location: "Ibadan",
        type: "Full-time",
        category: "Remote",
        salary: "₦100,000 - ₦150,000",
        description: "GlobalTel Communications is hiring Customer Service Representatives to provide excellent support to our customers. Training will be provided for the right candidates.",
        requirements: [
            "Minimum of OND/HND",
            "Excellent communication skills",
            "Customer service experience preferred",
            "Ability to handle difficult situations",
            "Computer literacy",
            "Patience and empathy"
        ],
        responsibilities: [
            "Handle customer inquiries via phone and email",
            "Resolve customer complaints",
            "Process orders and requests",
            "Maintain customer records",
            "Provide product information",
            "Meet performance targets"
        ],
        applicationEmail: "recruitment@globaltel.ng",
        deadline: "2026-02-25",
        postedDate: "2026-02-09",
        featured: false
    },
    {
        id: 9,
        title: "Graphic Designer",
        company: "Creative Studios Nigeria",
        location: "Lagos",
        type: "Full-time",
        category: "IT",
        salary: "₦200,000 - ₦350,000",
        description: "Creative Studios Nigeria is seeking a talented Graphic Designer to create visually stunning designs for our clients. The ideal candidate should have a strong portfolio and creative flair.",
        requirements: [
            "Bachelor's degree in Graphic Design or related field",
            "3+ years of professional design experience",
            "Proficiency in Adobe Creative Suite",
            "Strong portfolio demonstrating creativity",
            "Understanding of design principles",
            "Ability to work under tight deadlines"
        ],
        responsibilities: [
            "Create visual concepts and designs",
            "Design marketing materials and branding",
            "Collaborate with clients and team members",
            "Present design concepts",
            "Revise designs based on feedback",
            "Stay updated with design trends"
        ],
        applicationEmail: "jobs@creativestudios.ng",
        deadline: "2026-03-18",
        postedDate: "2026-02-07",
        featured: false
    },
    {
        id: 10,
        title: "Project Manager",
        company: "BuildRight Construction",
        location: "Abuja",
        type: "Full-time",
        category: "Engineering",
        salary: "₦400,000 - ₦600,000",
        description: "BuildRight Construction is looking for an experienced Project Manager to oversee construction projects from inception to completion. The role requires strong leadership and organizational skills.",
        requirements: [
            "Bachelor's degree in Civil Engineering or related field",
            "5+ years of project management experience",
            "PMP certification preferred",
            "Strong leadership and team management skills",
            "Excellent communication and negotiation skills",
            "Knowledge of construction processes and regulations"
        ],
        responsibilities: [
            "Plan and oversee construction projects",
            "Manage project budgets and timelines",
            "Coordinate with contractors and suppliers",
            "Ensure quality and safety standards",
            "Prepare project reports",
            "Resolve project issues and conflicts"
        ],
        applicationEmail: "hr@buildright.ng",
        deadline: "2026-03-08",
        postedDate: "2026-02-06",
        featured: true
    }
];

// Function to get all jobs
function getAllJobs() {
    return jobsData;
}

// Function to get featured jobs
function getFeaturedJobs() {
    return jobsData.filter(job => job.featured);
}

// Function to get latest jobs (last 5)
function getLatestJobs(count = 5) {
    return jobsData.slice(0, count);
}

// Function to get job by ID
function getJobById(id) {
    return jobsData.find(job => job.id === parseInt(id));
}

// Function to get jobs by category
function getJobsByCategory(category) {
    return jobsData.filter(job => job.category === category);
}

// Function to search jobs
function searchJobsData(keyword, location) {
    return jobsData.filter(job => {
        const matchesKeyword = !keyword || 
            job.title.toLowerCase().includes(keyword.toLowerCase()) ||
            job.company.toLowerCase().includes(keyword.toLowerCase()) ||
            job.description.toLowerCase().includes(keyword.toLowerCase());
        
        const matchesLocation = !location || 
            job.location.toLowerCase().includes(location.toLowerCase());
        
        return matchesKeyword && matchesLocation;
    });
}

// Function to save job to localStorage
function saveJob(job) {
    const jobs = getAllJobs();
    job.id = jobs.length > 0 ? Math.max(...jobs.map(j => j.id)) + 1 : 1;
    job.postedDate = new Date().toISOString().split('T')[0];
    jobs.push(job);
    
    // In a real application, this would save to a backend
    // For now, we'll just add it to the current session
    jobsData.push(job);
    return job;
}