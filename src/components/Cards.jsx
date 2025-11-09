import React from 'react'
import { Bookmark } from 'lucide-react'
import '../App.css'

const Cards = (props) => {

  return (
    <>
    
      <div className="card">
        <div className="top">
            <img src={props.companyLogoUrl} alt={props.companyName} />
            <button className="save-button">save
              <Bookmark size={16} strokeWidth={2} color="currentColor" />
            </button>
        </div>
        <div className="middle">
          <p>{props.companyName} <span className='ago'>{props.postedAgo}</span></p>
          <h1>{props.jobTitle}</h1>
          <div className="tags">
            {props.tags.map((tag, index) => (
              <h4 key={index} className="tag">{tag}</h4>
            ))}
          </div>

        </div>
        <div className="bottom">
          <div className="div">
            <h3>{props.salaryRange}</h3>
            <p>{props.location}</p>
          </div>
          <button className="apply-button">Apply Now</button>
        </div>
        



        

      </div>
    
    </>
  )
}


export default Cards