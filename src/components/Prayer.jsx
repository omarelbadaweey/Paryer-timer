import React from 'react'

function Prayer({name , time}) {
  return (
    <div className=" flex justify-between items-center bg-[#332a224e] backdrop-blur-[10px] rounded-[10px] text-white border-1 border-[#ffffff36] p-2 px-3 mb-2">
        <p>{name}</p>
        <p>{time}</p>
    </div>
  )
}

export default Prayer