import React, { useEffect, useState } from 'react';
import Job from './Job';

const Feature = () => {
    const [jobs,setjobs]=useState([]);
    useEffect(()=>{
        fetch('/jobs.json')
        .then(res=>res.json())
        .then(data=>setjobs(data))
       
    },[])
     
    return (
        <div>
            <div>
                <h3 className="font-bold text-3xl text-center mt-[40px]"> Featured Jobs </h3>
                <p className='text-[#757575] lg:ml-[400px] mt-5'>Explore thousands of job opportunities with all the information you need. Its your future</p>
               
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-2 h-full'>
                 {
                jobs.map(job=> <Job key={job.id} job={job}></Job>)
             }
            </div>
            
        </div>
    );
};

export default Feature;