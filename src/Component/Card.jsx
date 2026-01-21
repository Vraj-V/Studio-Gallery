import React from 'react'

const Card = ({e,idx}) => {
  return (
    <div>
        <a href={e.url} target='_blank'>
            <div className='h-34 w-70  bg-white rounded-xl overflow-hidden hover:scale-95 hover:shadow-2xl hover:brightness-55 '>
                <img className='h-full  w-full object-cover  '  src={e.download_url} alt={idx} />
                </div>
            <h2 className='font-bold pt-2 text-lg '>{e.author}</h2>
            </a>
    </div>
  )
}

export default Card