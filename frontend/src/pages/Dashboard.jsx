import{useEffect, useState} from 'react';
import { getDashboardData} from '../services/api';

function Dashboard() {
   const[dashboardData, setDashboardData] = useState(null);
   const[loading,setLoading] = useState(true);

   useEffect(() => {
       async function fetchDashboard(){
        try{
            const data = await getDashboardData();
            setDashboardData(data);
        } catch(error){
            console.error("Error fetching dashboard:", error);
        } finally{
            setLoading(false);
        }
       }

       fetchDashboard();
   }, []);

   if (loading){
    return <h1>Loading...</h1>;
   }

   return (
    <div>
        <h1> FocusImp Dashboard</h1>
        <p>User : {dashboardData.username}</p>
        <p>Focus Score : {dashboardData.focus_Score}</p>
        <p>Mode : {dashboardData.current_mode}</p>
    </div>
   );
}

export default Dashboard;