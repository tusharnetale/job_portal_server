import User from "../Modals/User.js";
import Job from "../Modals/Job.js";
import Application from "../Modals/Application.js";
import mongoose from "mongoose";

export const applyForJob = async (req, res) => {
    const { jobId } = req.params;

    try {
        if (req.user.role !== "user") {
            return res.status(403).json({
                message: "Access denied. Only users can apply"
            });
        }

        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }


        const existingApplication = await Application.findOne({
            userId: req.user.id,
            jobId: jobId
        });

        if (existingApplication) {
            return res.status(400).json({
                message: "You already applied"
            });
        }


        await Application.create({
            userId: req.user.id,
            jobId: jobId
        });

        res.status(201).json({
            message: "Application submitted successfully",
            application: {
                userId: req.user.id,
                jobId: jobId
            }
        });



    } catch (error) {
        res.status(500).json({
            message: "Error submitting application",
            error: error.message
        });

        if (err.response?.status === 400) {
            toast.info("You already applied for this job ⚠️");
        } else {
            toast.error(err.response?.data?.message || "Apply failed ❌");
        }
    }
};

// Get applications for a job by admin

export const getApplicationsForJob = async (req, res) => {
    const { jobId } = req.params;

    try {
        //  Auth check karrta hai ki user authenticated hai ya nahi
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        //  Role check karrta hai ki sirf recruiter hi applications dekh sakta hai
        if (req.user.role !== "recruiter") {
            return res.status(403).json({
                message: "Only recruiters allowed"
            });
        }

        //  Validate id
        if (!mongoose.Types.ObjectId.isValid(jobId)) {
            return res.status(400).json({
                message: "Invalid Job ID"
            });
        }

        //  Correct query
        const applications = await Application.find({ jobId: jobId })
            .populate("userId", "name email");

        //  Format response to include user details  
        const results = applications.map(app => ({
            _id: app._id,
            name: app.userId?.name,
            email: app.userId?.email,
            status: app.status,
            appliedAt: app.appliedAt
        }));
        console.log(results);


        res.status(200).json({
            message: "Applications retrieved successfully",
            data: results
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching applications",
            error: error.message
        });
    }
};



export const getMyApplications = async (req, res) => {
    try {
        if (req.user.role !== "user") {
            return res.status(403).json({
                message: "Only users can view their applications"
            });
        }

        const applications = await Application.find({
            userId: req.user.id
        }).populate("jobId");

        res.status(200).json(applications);

    } catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
};

export const updateApplicationStatus = async (req, res) => {
    const { applicationId } = req.params;
    const { status } = req.body;

    try {
        const application =
            await Application.findById(applicationId);

        if (!application) {
            return res.status(404).json({
                message: "Application not found",
            });
        }

        application.status = status;

        await application.save();

        res.status(200).json({
            message: "Status updated",
            application,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};