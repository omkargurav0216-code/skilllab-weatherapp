import React from "react";
import { useState } from "react";
import "./Music.css";
import song from "./Bairan.mp3";

function Music() {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggle = () => {

    const music = document.getElementById("audio");
    if (!music) return;
    // if (isPlaying) {
    if (music.paused) {
      music.play();
      setIsPlaying(true);
    } else {
      music.pause();
      setIsPlaying(false);
    }
  };

  return (
    <><div className="music-page">

      <audio src={song} id="audio" onEnded={() => {setIsPlaying(false)}}></audio>
      <div className="music-container">
        <div className="image-container"><img src="https://c.saavncdn.com/238/Bairan-Unknown-2026-20260223182954-500x500.jpg" alt="song-img" /></div>
        <div className="song-info">
          <h2>Bairan</h2>
          <p>Banjaree</p>
        </div>
        <div className="panel">
          <button className="prevbtn">Prev</button>
          <button className="playbtn" onClick={toggle}>
            {isPlaying ? "Pause" : "Play"} 
          </button>
          <button className="nextbtn">Next</button>
        </div>
      </div>
    </div>
    </>
  );
}

export default Music;
