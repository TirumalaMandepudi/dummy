import React, { useEffect, useState } from "react";
import axios from "axios";

function Stats() {

const [stats,setStats] = useState({});

useEffect(()=>{

axios.get("http://127.0.0.1:8000/api/admin/dashboard/")
.then(res=>{
setStats(res.data);
})
.catch(err=>console.log(err));

},[]);

return (

<div className="stats-container">

<div className="stat-card">
<h3>Total Students</h3>
<p>{stats.total_students}</p>
</div>

<div className="stat-card">
<h3>Total Courses</h3>
<p>{stats.total_courses}</p>
</div>

<div className="stat-card">
<h3>Applications</h3>
<p>{stats.applications}</p>
</div>

<div className="stat-card">
<h3>Active Users</h3>
<p>{stats.active_users}</p>
</div>

</div>

);

}

export default Stats;