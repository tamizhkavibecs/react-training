import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { buyBook } from '../redux/actions/bookActions';


export default function OtherBookComp() {
  const numOfBooks = useSelector(state => state.numOfBooks)
  const dispatch = useDispatch()

  return (
    <>
      <h3>HCL BOOKS STORE</h3>
      <p>Number of Books : {numOfBooks}</p>
      <button onClick={() => dispatch(buyBook())}>Buy Book </button>
    </>
  );
}
