import React, { useState } from "react";

const Navbar = () => {


    const[sidebar,setSidebar]=useState(false);

    console.log(sidebar)
  return (
    <>
      <div className="bg-linear-to-l from-Myblue2 to-Myblue1 sm:w-full max-sm:w-full h-25 border-0 rounded-bl-sm rounded-br-sm shadow-[1px_0px_5px_0.6px_black] flex items-center justify-center sticky top-0 z-1000 mb-[5vw]">


        <div className={`w-[max(280px,70%)] h-10 bg-Myblue4 flex items-center px-3 rounded-sm max-sm:flex-col max-sm:fixed top-0 right-0 bottom-0 justify-around max-sm:pl-5 max-sm:py-10 sm:justify-between max-sm:ml-10 ${sidebar ?"max-sm:h-full max-sm:w-60":"max-sm:hidden"} z-1000`}>

            <div className="sm:hidden absolute top-4 right-5" onClick={()=>{
                setSidebar(false);
            }}>
                <i className="fa-solid fa-x"></i>
                
                </div>


          <a href="#Doctors" className="font-Myfont1 text-sm md:text-base lg:text-lg font-medium">
            Home
          </a>
          <a href="#Doctors" className="font-Myfont1 text-sm md:text-base lg:text-lg font-medium">
            {" "}
            Documentations{" "}
          </a>
          <a href="#Doctors" className="font-Myfont1 text-sm md:text-base lg:text-lg font-medium">
            Healthcare
          </a>
          <a href="#Doctors" className="font-Myfont1 text-sm md:text-base lg:text-lg font-medium">
            Services
          </a>
          <a href="#Doctors" className="font-Myfont1 text-sm md:text-base lg:text-lg font-medium">
            Doctors
          </a>
        </div>
        <div onClick={()=>{
            setSidebar(true)
        }} className="sm:hidden absolute top-10 right-5 ">
            <i class="fa-solid fa-bars"></i>
        </div>


      </div>

     
    </>
  );
};

export default Navbar;
