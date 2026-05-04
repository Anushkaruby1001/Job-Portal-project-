import { Job } from "../models/job.model.js";

export const postJob = async (req, res) => {
    try {
         console.log("Request Body Received:", req.body);
        const {title, description, requirements, salary, location, jobType, experience, position, companyId,} = req.body;
        const userId = req.id;
        if(!title || !description || !requirements || !salary || !location || !jobType || !experience || !position || !companyId) {
            return res.status(400).json({
                message:"Something is Missing",
                success:false
            });
        };
        const job = await Job.create({
            title,
            description,
            requirements:requirements.split(","),
            salary:Number(salary),
            location,
            jobType,
            experienceLevel:experience,
            position,
            company:companyId,
            created_by:userId,
        });
        return res.status(201).json({
            message:"Job Created Successfully",
            job,
            success:true,
        });


    } catch (error) {
        console.log(error);
    };
};
export const getAllJobs = async (req, res) => {
  try {
    const { keyword = "", location, salary, industry } = req.query;

    // Base query
    const query = {
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ],
    };

    // Add location filter if provided
    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    // Add industry filter if provided (assuming industry is stored in "position")
    if (industry) {
      query.position = { $regex: industry, $options: "i" };
    }

    // Add salary filter if provided
    if (salary) {
      // Example: salary=0-40000 OR salary=100000-500000
      const [min, max] = salary.split("-").map((val) => parseInt(val));
      query.salary = { $gte: min || 0, $lte: max || 10000000 };
    }

    const jobs = await Job.find(query)
      .populate("company")
      .sort({ created_at: -1 });

    if (!jobs || jobs.length === 0) {
      return res.status(404).json({
        message: "Jobs not found",
        success: false,
      });
    }

    return res.status(200).json({
      jobs,
      success: true,
    });
  } catch (error) {
    console.error("❌ Error in getAllJobs:", error);
    res.status(500).json({ message: "Server error", success: false });
  }
};
//when a user clicks on a job to see its full description
export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId).populate({
            path:"applications"
        });
        if(!job){
            return res.status(404).json({
                message:"Job not found",
                success:false
            });
        };
        return res.status(200).json({
            job,
            success:true
        });
    } catch (error) {
        console.log(error);
    };
};
//shows all the jobs posted by the currently logged-in admin
export const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({created_by:adminId}).populate({
            path:'company',
            createdAt:-1
        });
        if(!jobs){
            return res.status(404).json({
                message:"Jobs not found",
                success:false
            });
        };
        return res.status(200).json({
            jobs,
            success:true
        });
    } catch (error) {
        
    }
}
