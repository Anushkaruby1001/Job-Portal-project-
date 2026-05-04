import  { useEffect } from 'react'
import axios from 'axios'
import { JOB_API_END_POINT } from '@/utils/constant'
import { setAllAdminJobs } from '@/redux/jobSlice'
import { useDispatch } from 'react-redux'

const useGetAllAdminJobs = () => {
    
    const dispatch = useDispatch();
    useEffect(()=>{
        const fetchAllAdminJobs = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/getadminjobs`,{withCredentials:true});
                console.log(" API Response:", res.data);
                if (res.status === 200 && res.data.jobs) {
                    dispatch(setAllAdminJobs(res.data.jobs))
                }else{
                    console.warn(" Jobs not found in API response");
                }
            } catch (error) {
                console.log(error)
                console.error(" Error fetching jobs:", error);
            }
        }
        fetchAllAdminJobs();
    },[dispatch]);
}

export default useGetAllAdminJobs