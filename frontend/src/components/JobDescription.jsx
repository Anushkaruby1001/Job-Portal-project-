import React, { useEffect, useState } from 'react'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { setSingleJob } from '@/redux/jobSlice';
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant';
import { useDispatch, useSelector } from 'react-redux';
import store from '@/redux/store';
import toast from 'react-hot-toast';
// import { setLoading } from '@/redux/authSlice';

const JobDescription = () => {
    const params = useParams();
    const jobId = params.id;
    const singleJob = useSelector(store=>store.job.singleJob)
    const {user} = useSelector(store=>store.auth);
    const [isApplied, setIsApplied] = useState(false);
    const [loading, setLoading] = useState(false);

    
    
    
    const dispatch = useDispatch();
   const applyJobHandler = async () => {
    if (isApplied || loading) return; // prevent duplicate clicks

    setLoading(true);
    try {
        const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`, {
            withCredentials: true,
        });

        if (res.data.success) {
            toast.success(res.data.message);

            // ✅ Re-fetch updated job data to reflect changes in Redux and UI
            const jobRes = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
                withCredentials: true,
            });

            if (jobRes.data.job) {
                dispatch(setSingleJob(jobRes.data.job));
                setIsApplied(true); // ✅ This makes the button update immediately
            }
        }
    } catch (error) {
        console.log(error);
        toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
        setLoading(false);
    }
};

    

useEffect(() => {
    const fetchSingleJob = async () => {
        try {
            const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, { withCredentials: true });
            if (res.status === 200 && res.data.job) {
                dispatch(setSingleJob(res.data.job));
                const applied = res.data.job.applications?.some(
                    (application) => application.applicant === user?._id
                );
                setIsApplied(applied);
                console.log("🧪 Applied status:", applied);

            } else {
                console.warn("⚠️ No job in response:", res.data);
            }
        } catch (error) {
            console.error("❌ Error fetching single job:", error);
        }
    };
    fetchSingleJob();
}, [jobId, dispatch, user?._id]);

    if (!singleJob) {
        return <p className="text-center text-gray-500">Loading job details...</p>;
    }
    // const isInitiallyApplied = singleJob?.applications?.some(application=>application.applicant == user?._id ) || false;
    // const [isApplied, setIsApplied] = useState(isInitiallyApplied);

    return (
        <div className='max-w-7xl mx-auto my-10'>
            <div className=' flex items-center justify-between'>
                <div>
                    <h1 className='font-bold text-xl'>{singleJob?.title}</h1>
                    <div className='flex items-center gap-2 mt-4'>
                        <Badge className={'text-blue-700 font-bold'} variant='ghost'>{singleJob?.position} Positions</Badge>
                        <Badge className={'text-[#F83002] font-bold'} variant='ghost'>{singleJob?.jobType}</Badge>
                        <Badge className={'text-[#7209b7]font-bold'} variant='ghost'>{singleJob?.salary}LPA</Badge>
                    </div>
                </div>
                <Button
                    onClick={applyJobHandler}
                    disabled={isApplied || loading}
                    className={`rounded-lg ${isApplied ? 'bg-gray-600 cursor-not-allowed' : 'bg-[#7209b7] hover:bg-[#5f32ad]'} `}>
                    {loading ? "Applying..." : isApplied ? 'Already Applied' : 'Apply Now'}
                    </Button>

            </div>
            <h1 className='border-b-2 border-b-gray-300 font-medium py-4'>job Description</h1>
            <div className='my-4'>
                <h1 className='font-bold my-1'>Role : <span className='pl-4 font-normal text-gray-800'>{singleJob?.position}</span></h1>
                <h1 className='font-bold my-1'>Location : <span className='pl-4 font-normal text-gray-800'>{singleJob?.location}</span></h1>
                <h1 className='font-bold my-1'>Description : <span className='pl-4 font-normal text-gray-800'>{singleJob?.description}</span></h1>
                <h1 className='font-bold my-1'>Experience : <span className='pl-4 font-normal text-gray-800'>{singleJob?.experience} yrs</span></h1>
                <h1 className='font-bold my-1'>Salary : <span className='pl-4 font-normal text-gray-800'>{singleJob?.salary}LPA</span></h1>
                <h1 className='font-bold my-1'>Total Applicants : <span className='pl-4 font-normal text-gray-800'>{singleJob?.applications?.length}</span></h1>
                <h1 className='font-bold my-1'>Posted Date : <span className='pl-4 font-normal text-gray-800'>{singleJob?.createdAt.split("T")[0]}</span></h1>
            </div>
        </div>
    )
}

export default JobDescription