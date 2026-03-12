export default function Home() {

function detectPlastic(){
alert("Vision Layer: Camera detected Plastic Bottle\nBrain Layer: CNN Model classified Plastic\nDecision Layer: Recycling bin selected\nAction Layer: Recycling bin opened\nLearning Layer: Data stored for training")
}

function detectFood(){
alert("Vision Layer: Camera detected Food Waste\nBrain Layer: CNN Model classified Organic\nDecision Layer: Organic bin selected\nAction Layer: Organic bin opened\nLearning Layer: Data stored for training")
}

function detectBattery(){
alert("Vision Layer: Camera detected Battery\nBrain Layer: CNN Model classified Hazardous\nDecision Layer: Hazardous bin selected\nAction Layer: Hazardous bin opened\nLearning Layer: Data stored for training")
}

return (

<div style={{padding:"40px", fontFamily:"Arial"}}>

<h1 style={{color:"green"}}>
Smart Sort – AI Waste Segregation System
</h1>

<p>
AI-powered intelligent waste segregation for sustainable future.
</p>

<hr/>

<h2>Live Waste Detection Demo</h2>

<button onClick={detectPlastic} style={{padding:"10px",margin:"10px"}}>
Plastic Bottle
</button>

<button onClick={detectFood} style={{padding:"10px",margin:"10px"}}>
Food Waste
</button>

<button onClick={detectBattery} style={{padding:"10px",margin:"10px"}}>
Battery
</button>

<hr/>

<h2>Smart Sort Bot Dashboard</h2>

<p>Status: Active</p>
<p>Plastic Recycled Today: 12 kg</p>
<p>Organic Processed Today: 8 kg</p>
<p>CO₂ Saved: 23 kg</p>

<hr/>

<h2>AI Processing Layers</h2>

<ul>

<li>Vision Layer – Camera + Computer Vision</li>

<li>Brain Layer – CNN Model + TensorFlow</li>

<li>Decision Layer – Python Decision Engine</li>

<li>Action Layer – Arduino Controlled Smart Bin</li>

<li>Learning Layer – Continuous Model Training</li>

</ul>

</div>

)

}