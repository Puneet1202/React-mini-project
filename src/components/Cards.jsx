import React from 'react'
import { Bookmark } from 'lucide-react'
import '../App.css'

const Cards = () => {

  return (
    <>
    
      <div className="card">
        <div className="top">
            <img src="https://imgs.search.brave.com/WTn8LqqqqZq1FKsfRr4_iFsnNVfD4ws5gu3qjgevZAw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/aWNvbnM4LmNvbS9j/b2xvci8xMjAwL2dv/b2dsZS1sb2dvLmpw/Zw" alt="" />
            <button className="save-button">save
              <Bookmark size={20} strokeWidth={2} />
            </button>
        </div>
        <div className="middle">
          <p>Google <span className='ago'>30 days ago</span></p>
          <h1>Graphic Designer</h1>
          <div className="tags">
            <h4 className="tag">Full-Time</h4>
            <h4 className="tag">Flexible schedule</h4>
          </div>

        </div>
        <div className="bottom">
          <div className="div">
            <h3>$150 - 200k</h3>
            <p>Mountain view,CA</p>
          </div>
          <button className="apply-button">Apply Now</button>
        </div>
        



        

      </div>
    
    </>
  )
}


export default Cards