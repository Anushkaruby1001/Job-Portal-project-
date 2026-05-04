import { useEffect } from "react";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";
import { setAllJobs } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";

const useGetAllJobs = (filters) => {
  const dispatch = useDispatch();
  const { searchedQuery } = useSelector((store) => store.job);

  useEffect(() => {
    const fetchAllJobs = async () => {
      try {
        // build query params dynamically
        const params = new URLSearchParams();

        if (searchedQuery) params.append("keyword", searchedQuery);
        if (filters?.location) params.append("location", filters.location);
        if (filters?.salary) params.append("salary", filters.salary);
        if (filters?.industry) params.append("industry", filters.industry);

        const res = await axios.get(
          `${JOB_API_END_POINT}/get?${params.toString()}`,
          { withCredentials: true }
        );

        console.log("API Response:", res.data);

        if (res.status === 200 && res.data.jobs) {
          dispatch(setAllJobs(res.data.jobs));
        } else {
          console.warn("Jobs not found in API response");
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };

    fetchAllJobs();
  }, [dispatch, searchedQuery, filters]);
};

export default useGetAllJobs;
