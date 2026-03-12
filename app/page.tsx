"use client";

import { useState } from "react";

export default function Home() {

const [showAI, setShowAI] = useState(false);

return (

<div style={{width:"100%", height:"100vh"}}>

{/* Your Lovable Website */}

<iframe
src="https://intelligent-sort.lovable.app/"
style={{
width:"100%",
height:"100%",
border:"none"
}}
/>


{/* Floating AI Button */}

<button
onClick={()=>setShowAI(true)}
style={{
position:"fixed",
bottom:"20px",
right:"20px",
padding:"15px",
background:"green",
color:"white",
borderRadius:"10px",
fontSize:"16px",
cursor:"pointer"
}}
>

Live AI Detection

</button>


{/* AI Popup */}

{showAI && (

<div style={{
position:"fixed",
top:"0",
left:"0",
width:"100%",
height:"100%",
background:"rgba(0,0,0,0.7)"
}}>

<div style={{
position:"absolute",
top:"50%",
left:"50%",
transform:"translate(-50%,-50%)",
width:"400px",
height:"500px",
background:"white",
borderRadius:"10px"
}}>

<button
onClick={()=>setShowAI(false)}
style={{
float:"right",
padding:"10px"
}}
>
Close
</button>


<iframe
src="/predict"
style={{
width:"100%",
height:"100%",
border:"none"
}}
/>

</div>

</div>

)}

</div>

);

}