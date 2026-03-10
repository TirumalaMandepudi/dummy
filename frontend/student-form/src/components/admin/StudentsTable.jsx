import React,{useEffect,useState} from "react";
import axios from "axios";

function StudentsTable(){

const [students,setStudents] = useState([]);

useEffect(()=>{

axios.get("http://127.0.0.1:8000/api/admin/latest-students/")
.then(res=>{
setStudents(res.data);
})

},[]);

return(

<table>

<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Course</th>
</tr>
</thead>

<tbody>

{students.map((s)=>(
<tr key={s.id}>
<td>{s.id}</td>
<td>{s.name}</td>
<td>{s.email}</td>
<td>{s.course}</td>
</tr>
))}

</tbody>

</table>

)

}

export default StudentsTable;