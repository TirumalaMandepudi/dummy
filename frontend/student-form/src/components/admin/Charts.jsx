import React from "react";

function Charts(){

return(

<div className="charts">

<div className="chart-card">

<h4>Students by Course</h4>

<div className="pie"></div>

</div>

<div className="chart-card">

<h4>Registration Growth</h4>

<div className="line"></div>

</div>

<div className="quick">

<h4>Quick Actions</h4>

<button className="btn blue">Add New Student</button>
<button className="btn orange">Manage Courses</button>
<button className="btn dark">View Reports</button>

</div>

</div>

)

}

export default Charts