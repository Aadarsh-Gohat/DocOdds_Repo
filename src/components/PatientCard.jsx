import React from "react";

const PatientCard = () => {
  return (




    <div className="bg-linear-to-b from-Myblue2 to-Myblue1 
    
    max-w-43.75 min-w-[121px]  w-[25%] 
    
    max-h-50 min-h-[138px] aspect-[3/4]
    
    rounded-[6px] shadow-[3px_4px_4px_0px_rgba(0,0,0,0.40)]">


      <div className="w-full flex items-center justify-evenly pt-1 mt-3 ">


        <div className="bg-gray-300  max-w-17.5 max-h-17.5 min-w-[50px]  min-h-[50px] w-[40%] h-[40%] aspect-square rounded-full"></div>  



        <img
          src="src\assets\plus-solid-full (1).svg"
          alt=""
          className="max-w-15 w-[max(30%,40px)] invert "
        />
      </div>




      <div className="w-[80%] ml-2 mt-2 flex flex-col items-start justify-center ">
        <h1 className="text-[clamp(13px,2vw,20px)] text-white">Doctor Id</h1>
        <p className="text-[clamp(11px,1vw,13px)] text-gray-300">Doctor Name</p>
        <p className="text-[clamp(11px,1vw,13px)] text-gray-300">Doctor Specialization</p>
        <p className="text-[clamp(11px,1vw,13px)] text-gray-300">Disease : Diabetes</p>
      </div>



    </div>
  );
};

export default PatientCard;
