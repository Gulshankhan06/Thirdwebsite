import React, { useState } from 'react'

function App() {
  let [Value, setValue]=useState('')
  return (
    <div className='body'>
      <div className='calculator'>

        <div className="screen"> {Value}</div>
        <div className="all-btns">
        <button onClick={()=>{setValue(' ')}}>C</button>
        <button onClick={()=>{setValue(Value+'%')}}>%</button>
        <button onClick={()=>{setValue(Value+'AC')}}>AC</button>
        <button onClick={()=>{setValue(Value+'/')}}>/</button>
        <button onClick={()=>{setValue(Value+'7')}}>7</button>
        <button onClick={()=>{setValue(Value+'8')}}>8</button>
        <button onClick={()=>{setValue(Value+'9')}}>9</button>
        <button onClick={()=>{setValue(Value+'+')}}>+</button>
        <button onClick={()=>{setValue(Value+'4')}}>4</button>
        <button onClick={()=>{setValue(Value+'5')}}>5</button>
        <button onClick={()=>{setValue(Value+'6')}}>6</button>
        <button onClick={()=>{setValue(Value+'-')}}>-</button>
        <button onClick={()=>{setValue(Value+'1')}}>1</button>
        <button onClick={()=>{setValue(Value+'2')}}>2</button>
        <button onClick={()=>{setValue(Value+'3')}}>3</button>
        <button onClick={()=>{setValue(Value+'*')}}>*</button>
        <button onClick={()=>{setValue(Value+'.')}}>.</button>
        <button onClick={()=>{setValue(Value+'0')}}>0</button>
        <button onClick={()=>{setValue(eval(Value))}}>=</button>
        <button onClick={()=>{setValue(Value+'+/-')}}>+/-</button>

</div>
      </div>

    </div>
  )
}

export default App