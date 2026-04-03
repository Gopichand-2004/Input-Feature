import {useState} from 'react'
import './App.css'
/*const App=()=>{
  const[data,setFun]=useState('')
  function fun(even){
    setFun(even.target.value)
  }
  return(
  <>
  <input className="de" type="text" placeholder="Type Something" onChange={fun} value={data}/>
  <p>{data}</p>
  </>
  )
}*/
const App=()=>{
  const[data,setFun]=useState({name:"",age:""})
  const[display,resetFun]=useState({name:"",age:""})
  function fun(e){
    const{name,value}=e.target
    setFun({...data,[name]:value})//{name:"",age:"",[name]:"Gopi" this values comefrom=>{name,value}=e.target because of destructuring them e={{name:name(given by the developer),value:Gopi(given by the user)}}}
  }
    function handleKey(e){
      if(e.key==="Enter"){
        resetFun(data)
        setFun({name:"",age:""})
      }
  }
  return(
    <>
    <div className="bg">
    <input name="name" className="de" type="text" placeholder="Type Something" onChange={fun} onKeydown={handleKey} value={data.name}/>
    <input name="age" className="de" type="text" placeholder="Type Something" onChange={fun} onKeydown={handleKey} value={data.age}/>
    <p>{data.name}</p>
    <p>{data.age}</p>
    </div>
    </>
  )
}
export default App