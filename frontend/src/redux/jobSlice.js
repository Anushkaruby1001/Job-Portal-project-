import { createSlice } from "@reduxjs/toolkit";

const jobSlice = createSlice({
    name: "jobs",
    initialState: {
        allJobs: [],
        allAdminJobs: [],
        singleJob: null,
        searchJobByText: "",
        allAppliedJobs: [],
        searchedQuery: "",
        savedJobs: [], // ✅ saved jobs list
    },
    reducers: {
        setAllJobs: (state, action) => {
            state.allJobs = action.payload;
        },
        setSingleJob: (state, action) => {
            state.singleJob = action.payload;
        },
        setAllAdminJobs: (state, action) => {
            state.allAdminJobs = action.payload;
        },
        setSearchJobByText: (state, action) => {
            state.searchJobByText = action.payload;
        },
        setAllAppliedJobs: (state, action) => {
            state.allAppliedJobs = action.payload;
        },
        setSearchedQuery: (state, action) => {
            state.searchedQuery = action.payload;
        },

        // New reducers for "Save for Later"
        saveJob: (state, action) => {
            const job = action.payload;
            state.savedJobs = state.savedJobs || []; // <-- ensure it's an array
            if (!state.savedJobs.find((j) => j._id === job._id)) {
                state.savedJobs.push(job);
            }
        },

        removeSavedJob: (state, action) => {
            const jobId = action.payload;
            state.savedJobs = state.savedJobs || [];
            state.savedJobs = state.savedJobs.filter((job) => job._id !== jobId);
        },

    },
});

export const {
    setAllJobs,
    setSingleJob,
    setAllAdminJobs,
    setSearchJobByText,
    setAllAppliedJobs,
    setSearchedQuery,
    saveJob,
    removeSavedJob, // export new actions
} = jobSlice.actions;

export default jobSlice.reducer;
