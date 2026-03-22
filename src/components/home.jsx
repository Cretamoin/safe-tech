import { useState } from "react";

import image1 from "../assets/wp1.jpeg";
import image2 from "../assets/wp2.jpeg";
import image3 from "../assets/wp3.jpeg";
import image4 from "../assets/wp4.jpeg";
import image5 from "../assets/wp5.jpeg";
import image6 from "../assets/wp6.jpeg";
import image7 from "../assets/wp7.jpeg";
import image8 from "../assets/wp8.jpeg";
import image9 from "../assets/wp9.jpeg";

function Home(){
    const images = [image1, image2, image3, image4, image5, image6, image7, image8, image9];
    const [i, setIndex] = useState(0);
    return (<>
    <div className="flex">
        <div className="w-1/2">
            <h5 className="text-5xl font-normal pt-5 pb-5">Story</h5>
            <p>A (modular, highly tweakable) responsive one-page template designed by <button className="underline hover:no-underline hover:text-blue-400 transition duration-400">HTML5 UP</button> UP and released for free under the <button className="underline hover:no-underline hover:text-blue-400 transition duration-400">Creative Commons</button>.</p>
            <p className="mt-5 mb-5">This is a <b>Banner</b> element, and it's generally used as an introduction or opening statement. You can customize its 
            <button className="underline hover:no-underline hover:text-blue-400 transition duration-400">style</button>, 
            <button className="underline hover:no-underline hover:text-blue-400 transition duration-400">scheme</button>, 
            <button className="underline hover:no-underline hover:text-blue-400 transition duration-400">color</button>, 
            <button className="underline hover:no-underline hover:text-blue-400 transition duration-400">size</button>, 
            <button className="underline hover:no-underline hover:text-blue-400 transition duration-400">orientation</button>, 
            <button className="underline hover:no-underline hover:text-blue-400 transition duration-400">content alignement</button>, and 
            <button onClick={() => setIndex((i + 1) % images.length)}className="underline hover:no-underline hover:text-blue-400 transition duration-400" >image position</button>, as well as assign it an optional onload or onscroll transition modifier ( <button className="underline hover:no-underline hover:text-blue-400 transition duration-400">details</button>).</p>
        </div >
        <div className="border-2 w-1/2">
            <img src={images[i]} alt="Here" className="w-full h-full object-cover"/>
        </div>
    </div>
    </>);
}
export default Home;