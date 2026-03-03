import React from 'react'

const DoctorCard = ({Doctor}) => {
  return (
    <>
    <div className="h-[50px] w-full bg-white my-2 shrink-0 rounded shadow-[2px_2px_4px_0px_rgba(0,0,0,0.40)] flex items-center justify-evenly ">




      <span className='w-1/2   overflow-hidden h-full  flex justify-center items-center font-Myfont1 text-sm font-medium '>{Doctor.name}</span>

      <span className='w-1/4  h-full  flex justify-center items-center font-Myfont1 text-sm text-gray-500 font-medium flex-wrap mx-2'>{Doctor.specialization}</span>

      <span className='w-1/4  h-full  flex justify-center items-center font-Myfont1 text-sm text-gray-500 font-medium mx-2 '>Button</span>

      <span className='w-1/4  h-full  flex justify-center items-center font-Myfont1 text-sm text-gray-500 font-medium mx-2 '>Patients</span>
      




        
      
    </div>
    </>
  )
}

export default DoctorCard
