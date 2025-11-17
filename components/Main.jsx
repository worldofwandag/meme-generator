import { useState, useEffect } from 'react'

export default function Main() {
    
    //for setting intial meme image and text
    const [meme, setMeme] = useState({
        topText: "One does not simply",
        bottomText: "Walk into Mordor",
        imageUrl: "http://i.imgflip.com/1bij.jpg"
    })
    //for storing API call  from imgflilp
    const [allMemes, setAllMemes] = useState([])
    
    //for calling the API (non async await style)
    async function fetchMemeArray() {
        const memeData = await fetch('https://api.imgflip.com/get_memes')
        const res = await memeData.json();  
        setAllMemes(res.data.memes)
    }
    
    //onclick function to choose random meme from array we got from API
    function handleChangeInput(e) {
        const { value, name } = e.currentTarget
        setMeme(prev => ({
            ...prev,
            [name]: value
        }))
    }
    
    //for real time text change in the meme
    function getMemeImage() {
        const randomIndex = Math.floor(Math.random() * allMemes.length);
        const randomMemeUrl = allMemes[randomIndex].url;
        setMeme(prev => ({
            ...prev, imageUrl: randomMemeUrl
        }))
        }
    
    //to fetch api
    useEffect(() => {
        fetchMemeArray()
    },[])
    
    
    
    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleChangeInput}
                        value={meme.topText}
                    />
                </label>


                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        onChange={handleChangeInput}
                        value={meme.bottomText}
                    />
                </label>
                <button onClick={getMemeImage}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={meme.imageUrl} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
    )
}