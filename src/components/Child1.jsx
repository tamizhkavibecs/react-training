import React from 'react'

const Child1 = ({ customer }) => {
  const { name, age, designation } = customer
  return (
    <>
    <div className="container">
      <h2>Functional Child Component</h2>
      <p className='name'>Name : {name}</p>
      <p className='age'>Age : {age}</p>
      <p className='designation'>Designation : {designation}</p>
      </div>
    </>
  )
}

export default Child1