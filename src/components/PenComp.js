
import { useDispatch, useSelector } from 'react-redux'
import { buyPen } from '../redux/actions/penActions'

export default function PenComp() {
    const numOfPens = useSelector(state => state.numOfPens)
    const dispatch = useDispatch()
    return (
        <>
            <h3>Pen Store</h3>
            <p>Number of Pens :{numOfPens} </p>
            <button onClick={() => dispatch(buyPen())}>Buy Pens</button>
        </>
    )
}
