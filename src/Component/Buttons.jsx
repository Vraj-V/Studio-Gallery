import React from 'react'

const Buttons = ({setUserData,setIndex,index}) => {
  return (
    <div>
        <div className='flex justify-center items-center gap-4  mt-5'>
      <button 
        className='bg-amber-500 text-sm p-2 rounded font-bold cursor-pointer'
        onClick={()=>{
          setUserData([]);
          if(index>1){
            console.log("prev button clicked");
            setIndex(index-1);
          }
        }}
        style={{opacity: index ==1 ? 0.5 : 1}}
        >Prev
        </button>
          <h4 className=''>Page {index}</h4>
        <button 
      className='bg-amber-500 text-sm p-2 rounded font-bold cursor-pointer'
      onClick={()=>{
        setUserData([]);
        console.log("next button clicked");
        setIndex(index+1)
      }}
      >Next
      </button>
    </div>
    
    </div>
  )
}

export default Buttons