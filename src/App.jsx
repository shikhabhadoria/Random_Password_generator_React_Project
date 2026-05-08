import { useState } from 'react'
import './App.css'
import usePasswordGenerator from './Hooks/use-password-generator'

function App() {
  const { password, errorMessage, generatePassword } = usePasswordGenerator();
  const [length, setLength] = useState(4);
  const [checkboxData, setCheckboxData] = useState([
    {title:"Include UpperCase Letters", state:false},
    {title:"Include LowerCase Letters", state:false},
    {title:"Include Numbers", state:false},
    {title:"Include Symbols", state:false}  
  ]);

  const handleCheckbox = (index) => {
    const updatedCheckboxData = [...checkboxData];
    updatedCheckboxData[index].state = !updatedCheckboxData[index].state;
    setCheckboxData(updatedCheckboxData);
  }

  return (

    //header with copy button
    <div className="container">
        {password && (
          <div className="header">
            <div className='title'>{password}</div>
            <button className="copyBtn" onClick={() => navigator.clipboard.writeText(password)}>Copy</button>
          </div>
        )}


        <div className='charlength'>
          <span>
            <label>Character length</label>
            <label>{length}</label>
          </span>
          <input type="range" min="4" max="20" value={length} onChange={(e) => {setLength(Number(e.target.value))}} />
        </div>


   
        <div className="checkboxes">
          {checkboxData.map((checkbox, index) => {
            return (<div key={index}>
              <input type="checkbox" checked={checkbox.state} onChange={() => handleCheckbox(index)} />
              <label>{checkbox.title}</label>
            </div>)
          })}
        </div>

        
        {errorMessage && <p className="error">{errorMessage}</p>}

    
        <button className="generateBtn" onClick={() => {generatePassword(length, checkboxData)}}>Generate password</button>
    </div>
  )
}

export default App
