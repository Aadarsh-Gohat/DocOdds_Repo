import React, { useEffect, useState } from "react";
import PatientCard from "./PatientCard";
import DoctorCard from "./DoctorCard";
import api from "@/api/axiosConfig";

const Patients = () => {
  const [vaar, setVaar] = useState([]);
  const [docvar,setDocvar]=useState(true)

  useEffect(() => {
    api
      .get("/alldoctors")
      .then((magic) => magic.data)
      .then((magic) => setVaar(magic));
  }, []);

  console.log(vaar);
  const vaaar=[2,3,4,5,6,2,3,4,5,6,2,3,4,5,6]


  

  
  return (
    <div className="max-w-[1349px] w-full max-h-[612px] mx-auto my-10 flex justify-evenly items-center mt-[5vw]  px-[10px] relative">



      <div className="max-w-[900px] sm:w-[67%] max-sm:w-full h-[589px]   flex flex-col justify-evenly ">



        <div className=" max-w-[855px] h-[3vw] max-h-[30px] min-h-[25px] flex justify-between  w-full max-sm:justify-around  ">


          <div className="bg-gray-300 w-[40%] max-w-[280px] min-w-[175px] h-[3vw] max-h-[30px] min-h-[25px]  rounded-[4px]  ml-[1vw]"></div>

          <div className="bg-gray-300 w-[40%] max-w-[280px] min-w-[175px] h-[3vw] max-h-[30px] min-h-[25px]  rounded-[4px]  ml-[1vw]  "></div>


          <div className="bg-gray-300 w-[30%] max-w-[175px]  h-[3vw] max-h-[30px] min-h-[25px]  rounded-[4px] max-sm:hidden ml-[1vw]"></div>

        </div>

        





        <div
          className=" relative w-full h-[80%]  overflow-auto flex flex-wrap content-evenly justify-center gap-10 [&::-webkit-scrollbar]:w-2
                [&::-webkit-scrollbar-track]:bg-transparent
                [&::-webkit-scrollbar-thumb]:rounded-full
                [&::-webkit-scrollbar-thumb]:bg-Myblue1"
        >


          

          {/* <div className="bg-red-300 flex justify-end w-full top-0 sticky   sm:hidden">

          <img src="src\assets\bars-solid-full.svg" alt="" className="max-w-[32px] max-h-[32px]    mx-3 "/>

          </div> */}


          <div className=" sm:hidden w-full  sticky top-0">

          <img src="src\assets\bars-solid-full.svg" alt="" className="max-w-[32px] max-h-[32px] absolute    mx-1 my-1 right-0 " onClick={()=>{
            setDocvar(false)
          }}/>

          </div>







          <div className=" 
    
    max-w-43.75 min-w-[121px]  w-[25%] 
    
    max-h-50 min-h-[138px] aspect-[3/4]
    
    
    flex justify-center items-center">

          <img src="src\assets\Plus Button.svg" alt="" className="max-w-43.75 w-[max(80%,90px)]" />


    </div>

          {vaaar.map(() => (
            <PatientCard />
            
          ))}
        </div>
      </div>











      <div className={`${docvar ?"max-sm:hidden":"max-sm:block absolute w-[357px]"} max-w-[390px] w-[40%]  max-h-[589px] h-[max(calc(614px-2vw),614px)] rounded-[7px] border-[2px] border-Myblue1 bg-linear-to-b from-Myblue1 to-Myblue2 bg-black flex flex-col items-center shadow-[-5px_0px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden sm:relative `}>


        <div className="font-Myfont1 font-medium w-full h-[50px] bg-white rounded-[6px] justify-center items-center flex flex-col ">
          

          <img src="src\assets\bars-solid-full.svg" alt="" className="max-w-[32px] max-h-[32px]  absolute  top- mx-1  right-0 hidden max-sm:block " onClick={()=>{
            setDocvar(true);
          }}/>

          
          This is Doctors
        </div>

        <div className="w-full h-[3vw] max-h-[30px] min-h-[25px] mt-2.5 flex justify-around items-center  mb-2">


          <div className=" bg-white max-w-[175px]  w-[55%] h-full rounded-[4px]"></div>
          <div className=" bg-white max-w-[113px]  w-[40%] h-full rounded-[4px]"></div>
        </div>
        <div
          className=" w-full h-full px-2 mb-2  flex flex-col overflow-auto   [&::-webkit-scrollbar]:w-2
                [&::-webkit-scrollbar-track]:bg-transparent
                [&::-webkit-scrollbar-thumb]:rounded-full
                [&::-webkit-scrollbar-thumb]:bg-white/30"
        >
          {vaaar.map((vaar) => (
            <DoctorCard Doctor={vaar} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Patients;
