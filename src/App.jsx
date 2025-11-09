import React from 'react'
import Cards from './components/Cards.jsx'

const jobData = [
  {
    id: 1,
    companyName: "Google",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
    postedAgo: "30 days ago",
    jobTitle: "Graphic Designer",
    tags: ["Full-Time", "Flexible schedule"],
    salaryRange: "$150 - 200k",
    location: "Mountain View, CA"
  },
  {
    id: 2,
    companyName: "Microsoft",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    postedAgo: "2 days ago",
    jobTitle: "Frontend Developer",
    tags: ["Full-Time", "Remote"],
    salaryRange: "$140 - 190k",
    location: "Redmond, WA"
  },
  {
    id: 3,
    companyName: "Apple",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    postedAgo: "15 days ago",
    jobTitle: "UI/UX Designer",
    tags: ["Contract", "Hybrid"],
    salaryRange: "$160 - 210k",
    location: "Cupertino, CA"
  },
  {
    id: 4,
    companyName: "Meta",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Meta-Logo.svg",
    postedAgo: "5 days ago",
    jobTitle: "Backend Engineer",
    tags: ["Full-Time"],
    salaryRange: "$170 - 230k",
    location: "Menlo Park, CA"
  },
  {
    id: 5,
    companyName: "Amazon",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    postedAgo: "10 days ago",
    jobTitle: "Data Scientist",
    tags: ["Full-Time", "Hybrid"],
    salaryRange: "$150 - 200k",
    location: "Seattle, WA"
  },
  {
    id: 6,
    companyName: "Netflix",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    postedAgo: "1 day ago",
    jobTitle: "Product Manager",
    tags: ["Full-Time", "Remote"],
    salaryRange: "$200 - 280k",
    location: "Los Gatos, CA"
  },
  {
    id: 7,
    companyName: "Adobe",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Adobe_Corporate_logo.svg",
    postedAgo: "22 days ago",
    jobTitle: "Software Engineer",
    tags: ["Internship", "On-site"],
    salaryRange: "$80 - 100k",
    location: "San Jose, CA"
  },
  {
    id: 8,
    companyName: "Salesforce",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",
    postedAgo: "7 days ago",
    jobTitle: "Marketing Lead",
    tags: ["Full-Time", "Flexible schedule"],
    salaryRange: "$130 - 180k",
    location: "San Francisco, CA"
  },
  {
    id: 9,
    companyName: "Nvidia",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/en/9/9d/Nvidia_logo.svg",
    postedAgo: "18 days ago",
    jobTitle: "AI Researcher",
    tags: ["Full-Time"],
    salaryRange: "$190 - 250k",
    location: "Santa Clara, CA"
  },
  {
    id: 10,
    companyName: "Intel",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Intel_logo_%282020%2C_dark_blue%29.svg",
    postedAgo: "45 days ago",
    jobTitle: "Hardware Engineer",
    tags: ["Part-Time", "Hybrid"],
    salaryRange: "$110 - 150k",
    location: "Chandler, AZ"
  }
];

const App = () => {
  return (
    <div className="parent">
      {jobData.map( jobs =>(
        <Cards 
        key={jobs.id}
        companyName={jobs.companyName}
        companyLogoUrl={jobs.companyLogoUrl}
        postedAgo={jobs.postedAgo}
        jobTitle={jobs.jobTitle}
        tags={jobs.tags}
        salaryRange={jobs.salaryRange}
        location={jobs.location}
        />
      ))}
     

      </div>
    
  )
}

export default App