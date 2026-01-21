import React,{useState} from 'react';
import './App.css';

function App() {
  const[message,setMessage] = useState('');

  const handleButtonClick = (buttonNumber) =>{
    switch(buttonNumber){
      case 1:
        setMessage('Hello There!');
        break;
      case 2:
        setMessage('Greetings!');
        break;
      case 3:
        setMessage('You are Awesome');
        break;
      case 4:
        setMessage('Have an Amazing Day');
        break;
        default:
          setMessage('');
    }
  };

  return(
      <div className='app'>
        <div className='container'>
          <h1>Click a button to see a message</h1>
          <div className="button-container">
            <button onClick ={()=>handleButtonClick(1)}>Button 1</button>
            <button onClick ={()=>handleButtonClick(2)}>Button 2</button>
            <button onClick ={()=>handleButtonClick(3)}>Button 3</button>
            <button onClick ={()=>handleButtonClick(4)}>Button 4</button>
          </div>
          <p>{message}</p>
        </div>
      </div>
  );

}

export default App;
