import React from 'react';
import image from '/Milestone-8/Task-1/Task-1/practice-task-1/src/assets/images/user.png'
import imageAccount from '/Milestone-8/Task-1/Task-1/practice-task-1/src/assets/icons/accounts.png'
import imageCreative from '/Milestone-8/Task-1/Task-1/practice-task-1/src/assets/icons/creative.png'
import imageMarketing from '/Milestone-8/Task-1/Task-1/practice-task-1/src/assets/icons/marketing.png'
import imageEng from '/Milestone-8/Task-1/Task-1/practice-task-1/src/assets/icons/chip.png'
import Feature from './Feature';


const Banner = () => {
    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img 
      src={image}
      className="max-w-sm rounded-lg shadow-2xl ml-20 "
    />
    <div>
      <h1 className="text-5xl font-bold">One Step <br /> Closer to Your <br /><span className='text-[#7E90FE]'> Dream Job</span></h1>
      <p className="py-6">
        Explore thousands of job opportunities with all the <br />information you need. Its your future. Come find it. Manage all <br />your job application from start to finish.
      </p>
      <button className="btn btn-primary rounded-2xl bg-[#7E90FE]">Get Started</button>
    </div>
  </div>
</div>
<div className='font-bold text-3xl text-center mt-10'>
    <h2>Job Category List</h2>
    </div>
    <p className='lg:ml-[400px] mt-5 text-[#757575]'>Explore thousands of job opportunities with all the information you need. Its your future</p>
      <div className='lg:flex gap-15 mt-10 lg:ml-[480px]'>
        <div>
           <img src={imageAccount} className='size-9 ml-[15px]' />
           <small className='font-bold'>Account & Finance </small> <br />
           <small className='text-[#757575]'>300 jobs available</small>
        </div>
         <div>
           <img src={imageCreative} className='size-9 ml-[15px]' />
           <small className='font-bold'>Creative Design </small><br />
           <small className='text-[#757575]'>100+ jobs available</small>
        </div>
         <div>
           <img src={imageMarketing} className='size-9 ml-[15px]' />
           <small className='font-bold'> Marketing & Sales</small> <br />
           <small className='text-[#757575]'>150 jobs available</small>
        </div>
         <div>
           <img src={imageEng} className='size-9 ml-[15px]' />
           <small className='font-bold'> Engineering Job</small> <br />
           <small className='text-[#757575]'>224 jobs available</small>
        </div>
      </div>
      <Feature></Feature>
        </div>
    );
};

export default Banner;