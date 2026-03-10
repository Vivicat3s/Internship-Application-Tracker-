function Sidebar(){

const logout=()=>{

localStorage.removeItem("user")
window.location.href="/"

}

return(

<div className="sidebar">

<h2>Tracker</h2>

<button onClick={logout}>
Logout
</button>

</div>

)

}

export default Sidebar