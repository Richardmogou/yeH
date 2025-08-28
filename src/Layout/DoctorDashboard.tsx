import { Outlet } from "react-router"
import Sidebar from "../components/doctor/sidebar/Sidebar"
import Header from "../components/header/Header"

const DoctorDashboard = () => {
  return (
   <div className='flex'>
        <Sidebar/>
            <div className='w-full overflow-hidden flex flex-col '>
        <Header/>
        <Outlet/>
        </div>
    </div>
  )
}

export default DoctorDashboard