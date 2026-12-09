import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePreview, downloadResumePdf } from "../services/interview.api"
import { useContext, useEffect } from "react"
import { InterviewContext } from "../style/interview.context"
import { useParams } from "react-router-dom"


export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context

    // const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
    //     setLoading(true)
    //     let response = null
    //     try {
    //         response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
    //         setReport(response.interviewReport)
    //     } catch (error) {
    //         console.log(error)
    //     } finally {
    //         setLoading(false)
    //     }

    //     return response.interviewReport
    // }

    const generateReport = async ({
    jobDescription,
    selfDescription,
    resumeFile
}) => {
    setLoading(true);

    try {
        const response = await generateInterviewReport({
            jobDescription,
            selfDescription,
            resumeFile
        });

        const interviewReport = response?.interviewReport;

        if (!interviewReport) {
            console.error("Interview report missing:", response);
            return null;
        }

        setReport(interviewReport);
        return interviewReport;

    } catch (error) {
        console.error("Generate Report Error:",
            error.response?.data || error.message
        );

        return null;

    } finally {
        setLoading(false);
    }
};

    const getReportById = async (interviewId) => {
        setLoading(true)
        try {
            const response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            setReport(null)
            console.error("Get Interview Report Error:", error.response?.data || error.message)
            return null
        } finally {
            setLoading(false)
        }
    }

    const getReports = async () => {
        setLoading(true)
        let response = null
        try {
            response = await getAllInterviewReports()
            setReports(response.interviewReports)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }

        return response.interviewReports
    }

    const getResumePreview = async (interviewReportId) => {
        setLoading(true)
        try {
            const response = await generateResumePreview({ interviewReportId })
            return response.html
        } catch (error) {
            console.error("Generate Resume Preview Error:", error.response?.data || error.message)
            alert("Could not generate the resume preview. Please try again.")
            return null
        } finally {
            setLoading(false)
        }
    }

    const getResumePdf = async (interviewReportId, html) => {
        setLoading(true)
        try {
            const response = await downloadResumePdf({ interviewReportId, html })
            const url = window.URL.createObjectURL(new Blob([response], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
            link.remove()
            window.setTimeout(() => window.URL.revokeObjectURL(url), 1000)
        }
        catch (error) {
            console.error("Download Resume Error:", error.response?.data || error.message)
            alert("Could not download the resume. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [ interviewId ])

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePreview, getResumePdf }

}