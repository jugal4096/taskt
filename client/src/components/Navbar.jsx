import React from "react";
import { FaTasks } from "react-icons/fa";
import { MdOutlineDarkMode } from "react-icons/md";
import { IoNotifications } from "react-icons/io5";

function Navbar(){

return(

<div className="navbar-custom">

<div className="d-flex justify-content-between align-items-center">

<div>

<h2 className="fw-bold">

<FaTasks color="#2563eb"/>

{" "}TaskFlow Pro

</h2>

<p className="text-secondary mb-0">

Organize • Prioritize • Achieve

</p>

</div>

<div className="fs-3">

<IoNotifications className="me-4"/>

<MdOutlineDarkMode/>

</div>

</div>

</div>

)

}

export default Navbar;