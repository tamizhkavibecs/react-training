import React, { Component } from 'react'

export class Child2 extends Component {
    
  render() {
    const {name,age,designation}=this.props.customer
    return (
      <>
      <div className="container">
      <h2>Class Component</h2>
      <p>Name : {name}</p>
      <p>Age : {age}</p>
      <p>Designation : {designation}</p>
      </div>
      </>
    )
  }
}

export default Child2