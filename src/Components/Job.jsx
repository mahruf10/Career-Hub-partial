import React from 'react';
import { FaLocationDot } from "react-icons/fa6";
import { TbCoin } from "react-icons/tb";

const Job = ({job}) => {
const {logo,company_name,job_title,remote_or_onsite,job_type,location,salary}=job
    return (
        <div className='bg-gray shadow-lg rounded-2xl p-6 m-4'>
            <div className="card  w-96 ">
  <figure className="px-10 pt-10">
    <img
      src={logo} 
     
      className="rounded-xl w-[150px] h-[60px]  " />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title font-bold">{job_title}</h2>
    <small className='text-[#757575]'> {company_name}</small>
   <div className='flex gap-5'>
    <button className="btn btn-outline btn-accent">{remote_or_onsite}</button>
    <button className="btn btn-outline btn-accent">{job_type}</button>
   </div>
   <p className='flex items-center gap-2'><FaLocationDot className='inline-block'/>{location} <TbCoin className='inline-block' /> Salary:{salary}</p>
    <div className="card-actions">
      <button className="btn btn-primary">View Details</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Job;