import React, { useState, useEffect } from "react";
import Navbar from "./shared/Navbar";
import Job from "./Job";
import { useSelector } from "react-redux";
import useGetAllJobs from "@/hooks/useGetAllJobs"; // ✅ make sure you import your custom hook

const Browse = () => {
  const { allJobs } = useSelector((store) => store.job);

  //  new state for loading
  const [loading, setLoading] = useState(true);

  //  run your custom hook
  useGetAllJobs();

  //  whenever allJobs updates, stop loading
  useEffect(() => {
    setLoading(false);
  }, [allJobs]);

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto my-10">
        <h1 className="text-xl font-bold mb-6">
          Search Results ({allJobs.length})
        </h1>

        {/*  show loading state */}
        {loading ? (
          <p className="text-gray-500">Loading jobs...</p>
        ) : allJobs.length === 0 ? (
          //  no jobs found
          <p className="text-red-500">No jobs found for your search.</p>
        ) : (
          //  jobs grid
          <div className="grid grid-cols-3 gap-4">
            {allJobs.map((job) => (
              <Job key={job._id || index} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Browse;
