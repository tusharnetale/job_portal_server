import Job from "../Modals/Job.js";
import Application from "../Modals/Application.js";

// Create a new job
export const createJob = async (req, res) => {
    const { title, description, company, location, salary } = req.body;

    try {
        
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        if (req.user.role !== "recruiter") {
            return res.status(403).json({
                message: "Only recruiters can create jobs"
            });
        }

        if (!title || !description || !company || !location || !salary) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const newJob = new Job({
            title: title.trim(),
            description: description.trim(),
            company: company.trim(),
            location: location.trim(),
            salary: Number(salary),
            createdBy: req.user.id
        });

        await newJob.save();

        res.status(201).json({
            message: "Job created successfully",
            job: newJob
        });

        consolle.log("Job created:", newJob);

    } catch (error) {
        res.status(500).json({
            message: "Error creating job",
            error: error.message
        });
    }
};
// Get all jobs for only recruiters
export const getAllJobs = async (req, res) => {
  try {
    
    const jobs = await Job.find()
      .populate("createdBy", "name email");

    const jobsWithCount = [];

    for (let job of jobs) {
      const count = await Application.countDocuments({
        jobId: job._id
      });

      jobsWithCount.push({
        ...job._doc, // original job data
        applicantsCount: count // add count
      });
    }

    res.status(200).json({
      message: "Jobs retrieved successfully",
      jobs: jobsWithCount
    });

  } catch (error) {
    res.status(500).json({
      message: "Error retrieving jobs",
      error: error.message
    });
  }
};

export const getMyJobs = async (req, res) => {
  try {
    if (req.user.role !== "recruiter") {
      return res.status(403).json({
        message: "Only recruiters can access this route",
      });
    }

    const jobs = await Job.find({
      createdBy: req.user.id,
    });

    const jobsWithCount = [];

    for (let job of jobs) {
      const applicantsCount =
        await Application.countDocuments({
          jobId: job._id,
        });

      jobsWithCount.push({
        ...job._doc,
        applicantsCount,
      });
    }

    res.status(200).json({
      jobs: jobsWithCount,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching jobs",
      error: error.message,
    });
  }
};