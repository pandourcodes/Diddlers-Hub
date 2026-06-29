import React from 'react'

const Card = (props) => {
  return (
    <>
      <div className="cards">
          <div className="top">
              <span className='status' style={{backgroundColor: props.statusColor}}>{props.status}</span>
              <span className='age'>{props.age}</span>
          </div>
          <div className="center">
            <img src={props.image} alt="" />

            <h4>{props.name}</h4>
            <p>{props.bio}</p>
            <ul>
              <li>{props.tag1}</li>
              <li>{props.tag2}</li>
              <li>{props.tag3}</li>
            </ul>
            <p className='statement'>{props.about}</p>
          </div>
          <div className="bottom">
            <h4>View Profile</h4>
          </div>
        </div>
    </>
  )
}

export default Card