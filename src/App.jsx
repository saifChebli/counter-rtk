import { useState } from 'react'
import { useSelector , useDispatch } from 'react-redux'
import { increment , decrement , incrementByAmount } from './redux/counterSlice'

const App = () => {

const count = useSelector(state => state.counter.value)

const dispatch = useDispatch()

const [amount , setAmount] = useState(0)


  return (
    <div>
      <h1>Redux Toolkit Counter</h1>
      <p>{count}</p>

      <button onClick={() => dispatch(increment())}>+1</button>
      <button onClick={() => dispatch(decrement())}>-1</button>

      <div style={{marginTop : 10}} >
        <input type="number" value={amount} onChange={e => setAmount(Number(e.target.value)) }   />
        <button onClick={() => dispatch(incrementByAmount(amount))}>Add Amount</button>
      </div>
    </div>
  )
}

export default App