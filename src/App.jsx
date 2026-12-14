import Navbar from "./Navbar"
import Home from "./Home"
import { useState } from "react"



const App = () => {
  const [image, setImage] = useState(null);



  const getImageApi = () => {
    const apiKey = import.meta.env.VITE_UNSPLASH_API_KEY;

    if (!apiKey) {
      console.error("Missing VITE_UNSPLASH_API_KEY. Add it to the .env file.");
      return;
    }

    fetch(`https://api.unsplash.com/photos/random?count=10&client_id=${apiKey}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Unsplash API request failed (${response.status})`);
        }
        return response.json();
      })
      .then((data) => setImage(data))
   
      .catch((error) => console.error(error));
  }

  

  return (
    <div>
      <Navbar image={image} />
      <Home onImageChange={getImageApi} image={image} />
   
    </div>
  )
}

export default App