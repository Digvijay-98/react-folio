import axiosInstance from "./api"

export async function getProjects() {
   const res = await axiosInstance.get("/projects")

    if (res) {
        return res.data
    } else {
        console.log("Error while fetch data");
        
    }
}


// const axiosInstance = axios.create({
//     baseURL: "https://674e84f1635bad45618eebc1.mockapi.io/api/v1/",
//     headers: {"Content-Type": "application/json"

//     },timeout: 10000
// })
// export default axiosInstance

// axios.get("https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects")
// axios.get("https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects/21")
// axios.post("https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects", {
     
//     "id": "45",
//     "ProjectName": "User Profile Page",
//     "Details": "Profile management",
//     "startDate": "2026-02-10",
//     "EndDate": "2026-02-28",
//     "priority": "Medium",
//     "Department": "Frontend",
//     "status": "Completed"
  
// })
// axios.delete("https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects/21")
// axios.put("https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects",{
//     status: "incompete",
//     startDate: "01.01.2027",
//     EndDate: "09.01.2027"
// })
// axios.patch("https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects", {
//     status:("completed")
// })
