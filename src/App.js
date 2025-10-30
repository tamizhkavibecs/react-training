
import './App.css';
import { useDispatch, useSelector } from 'react-redux';
import { buyBook } from './redux/actions/bookActions';
import OtherBookComp from './components/OtherBookComp';
import PenComp from './components/PenComp';

function App() {
  const numOfBooks = useSelector(state => state.numOfBooks)
  const dispatch = useDispatch()

  return (
    <>
      <h3>HCL BOOKS STORE</h3>
      <p>Number of Books : {numOfBooks}</p>
      <button onClick={() => dispatch(buyBook())}>Buy Book </button>
      <hr />
      <OtherBookComp />
      <hr />
      <PenComp />
    </>
  );
}

export default App;
