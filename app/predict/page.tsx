"use client";

import { useState, useRef } from "react";
import * as tmImage from "@teachablemachine/image";

export default function PredictPage() {

const modelURL = "https://teachablemachine.withgoogle.com/models/aHtAKHoCj/";

const [result, setResult] = useState("Waiting...");
const [confidence, setConfidence] = useState("");

const webcamRef = useRef<HTMLVideoElement>(null);

let model:any;

async function loadModel(){

model = await tmImage.load(
modelURL + "model.json",
modelURL + "metadata.json"
);

}

async function startWebcam(){

await loadModel();

const stream = await navigator.mediaDevices.getUserMedia({
video:true
});

if(webcamRef.current){

webcamRef.current.srcObject = stream;

webcamRef.current.play();

}

predictLoop();

}

async function predictLoop(){

if(!webcamRef.current) return;

const prediction = await model.predict(webcamRef.current);

let highest = prediction[0];

for(let p of prediction){

if(p.probability > highest.probability){

highest = p;

}

}

setResult(highest.className);

setConfidence(
(highest.probability * 100).toFixed(2) + "%"
);

requestAnimationFrame(predictLoop);

}

async function uploadImage(event:any){

await loadModel();

const file = event.target.files[0];

const img = new Image();

img.src = URL.createObjectURL(file);

img.onload = async ()=>{

const prediction = await model.predict(img);

let highest = prediction[0];

for(let p of prediction){

if(p.probability > highest.probability){

highest = p;

}

}

setResult(highest.className);

setConfidence(
(highest.probability * 100).toFixed(2) + "%"
);

};

}

return (

<div style={{
padding:"40px",
fontFamily:"Arial"
}}>

<h1>Smart Sort AI Detection</h1>

<button onClick={startWebcam}
style={{
padding:"10px",
background:"green",
color:"white",
borderRadius:"5px"
}}>
Start Webcam
</button>

<br/><br/>

<video
ref={webcamRef}
width="300"
height="300"
style={{
border:"3px solid green"
}}
/>

<br/><br/>

<input type="file" onChange={uploadImage}/>

<h2>Prediction: {result}</h2>

<h3>Confidence: {confidence}</h3>

<div style={{
marginTop:"20px",
padding:"20px",
background:"#e8f5e9",
width:"300px"
}}>

<h3>Smart Sort Action:</h3>

{result === "recyclable" && "♻️ Recycling Bin Opened"}

{result === "organic" && "🌱 Compost Bin Opened"}

{result === "hazardous" && "⚠️ Hazardous Bin Opened"}

</div>

</div>

);

}