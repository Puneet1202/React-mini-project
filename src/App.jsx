import React from 'react'
import Cards from './components/Cards.jsx'

const jobData = [
  {
    id: 1,
    companyName: "Google",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/64px-Google_%22G%22_logo.svg.png",
    postedAgo: "30 days ago",
    jobTitle: "Graphic Designer",
    tags: ["Full-Time", "Flexible schedule"],
    salaryRange: "$150 - 200k",
    location: "Mountain View, CA"
  },
  {
    id: 2,
    companyName: "Microsoft",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/64px-Microsoft_logo.svg.png",
    postedAgo: "2 days ago",
    jobTitle: "Frontend Developer",
    tags: ["Full-Time", "Remote"],
    salaryRange: "$140 - 190k",
    location: "Redmond, WA"
  },
  {
    id: 3,
    companyName: "Apple",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/64px-Apple_logo_black.svg.png",
    postedAgo: "15 days ago",
    jobTitle: "UI/UX Designer",
    tags: ["Contract", "Hybrid"],
    salaryRange: "$160 - 210k",
    location: "Cupertino, CA"
  },
  {
    id: 4,
    companyName: "Meta",
    companyLogoUrl: "https://imgs.search.brave.com/QuUU1QCPdV9t8YbOt6JZnhZZcFfmDZ0-ytQz8yMy-18/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9mcmVl/cG5nbG9nby5jb20v/aW1hZ2VzL2FsbF9p/bWcvMTcyMzgwOTA5/N21ldGEtbG9nby13/aXRoLXRleHQucG5n",
    postedAgo: "5 days ago",
    jobTitle: "Backend Engineer",
    tags: ["Full-Time"],
    salaryRange: "$170 - 230k",
    location: "Menlo Park, CA"
  },
  {
    id: 5,
    companyName: "Amazon",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/64px-Amazon_logo.svg.png",
    postedAgo: "10 days ago",
    jobTitle: "Data Scientist",
    tags: ["Full-Time", "Hybrid"],
    salaryRange: "$150 - 200k",
    location: "Seattle, WA"
  },
  {
    id: 6,
    companyName: "Netflix",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/64px-Netflix_2015_logo.svg.png",
    postedAgo: "1 day ago",
    jobTitle: "Product Manager",
    tags: ["Full-Time", "Remote"],
    salaryRange: "$200 - 280k",
    location: "Los Gatos, CA"
  },
  {
    id: 7,
    companyName: "Adobe",
    companyLogoUrl: "https://imgs.search.brave.com/dSuxPhVq9ov6b0WtdaB3Gs8wLjpJ-7hcF8k-SXJjBPE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4z/ZC5pY29uc2NvdXQu/Y29tLzNkL2ZyZWUv/dGh1bWIvZnJlZS1h/ZG9iZS0zZC1sb2dv/LXBuZy1kb3dubG9h/ZC0zNjQwMjk2LnBu/Zw",
    postedAgo: "22 days ago",
    jobTitle: "Software Engineer",
    tags: ["Internship", "On-site"],
    salaryRange: "$80 - 100k",
    location: "San Jose, CA"
  },
  {
    id: 8,
    companyName: "Salesforce",
    companyLogoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Salesforce.com_logo.svg/64px-Salesforce.com_logo.svg.png",
    postedAgo: "7 days ago",
    jobTitle: "Marketing Lead",
    tags: ["Full-Time", "Flexible schedule"],
    salaryRange: "$130 - 180k",
    location: "San Francisco, CA"
  },
  {
    id: 9,
    companyName: "Nvidia",
    companyLogoUrl: "https://imgs.search.brave.com/58rA0fm9wmvNkKP3Wpp-_mogdPUVEvgMNJQd92GKPS8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5kZXNpZ25ydXNo/LmNvbS9pbnNwaXJh/dGlvbl9pbWFnZXMv/ODMwMDA4L2NvbnZl/cnNpb25zL1BpY3R1/cmUxXzJhNzIyZTQz/MGZkYi1kZXNrdG9w/LmpwZw",
    postedAgo: "18 days ago",
    jobTitle: "AI Researcher",
    tags: ["Full-Time"],
    salaryRange: "$190 - 250k",
    location: "Santa Clara, CA"
  },
  {
    id: 10,
    companyName: "Intel",
    companyLogoUrl: "https://imgs.search.brave.com/Ze4dsKPzhFJHdIY7yHCqLLEmoCpvr--FoRIz9A021WY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIwLzEw/L0ludGVsLUluc2lk/ZS1Mb2dvLTIwMDgt/NTAweDM3MS5qcGc",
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