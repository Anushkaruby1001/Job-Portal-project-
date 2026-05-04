import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Job from "./Job";
import { removeSavedJob } from "@/redux/jobSlice";

const SavedJobs = () => {
  const dispatch = useDispatch();

  // Get saved jobs and user
  const savedJobs = useSelector((state) => state.job?.savedJobs) || [];
  const user = useSelector((state) => state.auth.user);

  // If not logged in, show message
  if (!user) {
    return (
      <div className="max-w-7xl mx-auto mt-10 px-4 text-center">
        <p className="text-gray-500 text-lg">
          Please log in to view your saved jobs.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto mt-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Saved Jobs</h1>

      {savedJobs.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">
          You haven’t saved any jobs yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedJobs.map((job) => (
            <div key={job._id} className="relative">
              <Job job={job} />
              <button
                onClick={() => dispatch(removeSavedJob(job._id))}
                className="absolute top-2 right-2 text-sm bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedJobs;
