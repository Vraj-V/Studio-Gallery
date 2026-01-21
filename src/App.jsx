import React,{useState} from 'react'
import axios from 'axios'  
import { useEffect } from 'react';
import Card from './Component/Card.jsx';
import Buttons from './Component/Buttons.jsx';


const App = () => {
  const [Userdata,setUserData]=useState([]);
  const [index, setIndex] = useState(2);
  const [loading, setLoading] = useState(false);

  const [search,setSearch] = useState("");
  // Fetching API with axios
  const getData= async()=>{
    console.log("data aaya raha hai");
      setLoading(true);
    
    try{
      const response  = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`);
      setUserData(response.data)
      console.log(response.data);
    }catch(error){
      console.error("Error fetching of data :",error)
    }finally{
      setLoading(false);
    }
  }

  // Rendering and calling getData() fnc with useEffect , whenever the index change the func() will call again, and update the index
  useEffect(function(){
    getData()
  },[index])
  
    const handleSearch = (e)=>{
    setSearch(e.target.value);
  }

  const filterSearch = Userdata.filter((e)=>{
    return e.author.toLowerCase().includes(search.toLowerCase())
  })
  let printUSerData = 'Loading. . . . ';
  if(filterSearch.length > 0){
    printUSerData = filterSearch.map(function(e,idx){
      return <div key={idx}>
        <Card e={e} idx={idx}/>
                  </div>
    })
  }



  return (
    <div className='bg-black overflow-auto h-screen p-5  text-white w-full lg:overflow-hidden'>
      <div className='flex justify-between px-10'>
      <h1 className='text-center text-4xl font-bold'>Studio Gallery</h1>
        <input type="text" placeholder='search' className='border active:border-amber-400 p-3' value={search}  onChange={handleSearch} />
        
        </div>
  <div className='flex flex-wrap gap-4 lg:w-400 md:w-300  sm:w-250 p-10 lg:px-10 sm:px-5 '>
        {printUSerData}
  </div>

      < Buttons
        setUserData ={setUserData}
        setIndex = {setIndex}
        index = {index}
      />

    </div>
  )
}

export default App



// Note: 
/*
1. What is have import?

  import React,{useState} from 'react'                 //useState = handle the change in states,
  import axios from 'axios'                           // axios use for fetching Api it is Node JS library
  import { useEffect } from 'react';                 // useEffect = run the function in side Way without effecting.
  import Card from './Component/Card.jsx';          // Import the function named Card from the 'component Folder'.
  import Buttons from './Component/Buttons.jsx';   // Import the function named Buttons from the 'component Folder'

2. fetch Function
  
const getData= async()=>{
      console.log("data aaya raha hai");
      setLoading(true);
    
    try{
      const response  = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`);
      setUserData(response.data)
      console.log(response.data);
    }catch(error){
      console.error("Error fetching of data :",error)
    }finally{
      setLoading(false);
    }
  }
//Using try-catch to handle the error 
we have use async function to get data and await the program untill data or program is executed.


3. UseEffect use case.
  useEffect(function(){
      getData()
    },[index])
    
Now getData() function one time, but it run on side way without affecting the main function, 
This way we can handle the waiting for Fetching Api, means APi can take as much as time without affecting the functions,
And we have given the Dependencies [index] means every time the index value is change the useEffect will run again. it will not 
run every time, only when index is change, protecting from over use of Calling APi, prevent from exhausting Api.


4. handling APi
  
  
  let printUSerData = 'Loading. . . . ';
    if(Userdata.length > 0){
      printUSerData = Userdata.map(function(e,idx){
        return <div key={idx}>
          <Card e={e} idx={idx}/>
                    </div>
      })
    }
  
    using printUserData we handle the Loading process... You see fetching an API may take long time around 2-3 min, making 
    to show user that data is loading.
    now, once we get the data we handle validation using if-else 
      and apply .map on the array, Note that response of API was store in setUserData(response.data) and SetUserData was an array.
      we take individual elem and index, and return a card, that detail the img, using function and return

  */