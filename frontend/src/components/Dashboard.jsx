import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";
import "../styles/dashboard.css";

const companies = [
"Google","Amazon","Microsoft","Apple","Meta","Netflix","Tesla",
"TCS","Infosys","Wipro","Accenture","IBM","Capgemini",
"Deloitte","Oracle","Cisco","Intel","Adobe","PayPal","SAP",
"Salesforce","LinkedIn","Uber","Airbnb","Spotify","Flipkart",
"Swiggy","Zomato","Paytm","PhonePe"
];

const roles = [
"Software Engineer Intern",
"Frontend Developer Intern",
"Backend Developer Intern",
"Full Stack Developer Intern",
"Data Analyst Intern",
"Machine Learning Intern",
"Cloud Engineer Intern",
"DevOps Intern",
"UI/UX Designer Intern",
"Mobile App Developer Intern",
"Cybersecurity Intern",
"Product Manager Intern",
"Business Analyst Intern",
"Marketing Intern",
"Sales Intern",
"HR Intern",

];

function Dashboard(){

const [applications,setApplications] = useState([]);

const [company,setCompany] = useState("");
const [role,setRole] = useState("");
const [status,setStatus] = useState("Applied");
const [date,setDate] = useState("");

const [search,setSearch] = useState("");

const user = JSON.parse(localStorage.getItem("user"));

/* LOAD APPLICATIONS */

useEffect(()=>{
loadApplications();
},[]);

const loadApplications = async () => {

try{

const res = await axios.get(
"http://localhost:5000/applications/"+user._id
);

setApplications(res.data);

}catch(err){

console.log(err);

}

};

/* SAVE APPLICATION */

const saveApplication = async () => {

if(!company || !role){

alert("Please fill company and role");
return;

}

try{

await axios.post(
"http://localhost:5000/applications",
{
userId: user._id,
company,
role,
status,
date
}
);

setCompany("");
setRole("");
setDate("");

loadApplications();

}catch(err){

console.log(err);

}

};

/* DELETE APPLICATION */

const deleteApplication = async (id) => {

try{

await axios.delete(
"http://localhost:5000/applications/"+id
);

loadApplications();

}catch(err){

console.log(err);

}

};

/* SEARCH */

const filteredApps = applications.filter(app =>
app.company.toLowerCase().includes(search.toLowerCase())
);

/* DASHBOARD STATS */

const total = applications.length;

const applied = applications.filter(a=>a.status==="Applied").length;

const rejected = applications.filter(a=>a.status==="Rejected").length;

const offer = applications.filter(a=>a.status==="Offer").length;

const successRate = total===0 ? 0 : Math.round((offer/total)*100);

return(

<div className="layout">

<Sidebar/>

<div className="main">

<h1>Internship Dashboard</h1>

<div className="cards">

<div className="card">
Total<br/>{total}
</div>

<div className="card applied">
Applied<br/>{applied}
</div>

<div className="card rejected">
Rejected<br/>{rejected}
</div>

<div className="card offer">
Offer<br/>{offer}
</div>

</div>

<div className="progress">

<div
className="progress-fill"
style={{width: successRate + "%"}}
/>

</div>

<p className="success">
Success Rate: {successRate}%
</p>

<div className="form">

<input
list="companies"
placeholder="Company"
value={company}
onChange={(e)=>setCompany(e.target.value)}
/>

<datalist id="companies">

{companies.map((c,i)=>(
<option key={i} value={c}/>
))}

</datalist>

<input
list="roles"
placeholder="Role"
value={role}
onChange={(e)=>setRole(e.target.value)}
/>

<datalist id="roles">

{roles.map((r,i)=>(
<option key={i} value={r}/>
))}

</datalist>

<input
type="date"
value={date}
onChange={(e)=>setDate(e.target.value)}
/>

<select
value={status}
onChange={(e)=>setStatus(e.target.value)}
>

<option>Applied</option>
<option>Interview</option>
<option>Rejected</option>
<option>Offer</option>

</select>

<button onClick={saveApplication}>
Save Application
</button>

</div>

<input
className="search"
placeholder="Search company..."
onChange={(e)=>setSearch(e.target.value)}
/>

<table>

<thead>

<tr>
<th>Company</th>
<th>Role</th>
<th>Status</th>
<th>Date</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{filteredApps.map((app)=> (

<tr key={app._id}>

<td>{app.company}</td>
<td>{app.role}</td>
<td>{app.status}</td>
<td>{app.date}</td>

<td>

<button
className="delete"
onClick={()=>deleteApplication(app._id)}
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

);

}

export default Dashboard;