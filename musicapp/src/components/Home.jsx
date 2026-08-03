import React from "react";
import './Home.css';
function Home() {
  return (
    <>
      <div className="home-container">
        <div className="home-card">
          <img src="https://a10.gaanacdn.com/gn_img/albums/qaLKY623pO/LKYolGVGWp/size_m_1764767081.jpg" alt="" />
          <div className="card-body">
            <h5 className="song-card-title">Song 1</h5>
            <p className="card-text">
              Powerful anthem showcasing fierce determination rhythmic beats and intense vocals capturing heroic spirit and unstoppable drive throughout the track.
            </p>
            <a href="#" className="btn btn-primary">
              Listen it!
            </a>
          </div>
        </div>
        <div className="home-card">
          <img src="https://c.saavncdn.com/238/Bairan-Unknown-2026-20260223182954-500x500.jpg" alt="" />
          <div className="card-body">
            <h5 className="song-card-title">Song 2</h5>
            <p className="card-text">
              Melodic emotional song expressing longing heartbreak and feelings through soulful lyrics gentle music and haunting vocals that linger beautifully.
            </p>
            <a href="#" className="btn btn-primary">
              Listen it!
            </a>
          </div>
        </div>
        <div className="home-card">
          <img src="https://i.scdn.co/image/ab67616d00001e02d1319094188b20a941a0ddd8" alt="" />
          <div className="card-body">
            <h5 className="song-card-title">Song 3</h5>
            <p className="card-text">
              Electronic track featuring heavy bass rapid rhythms and edgy transitions creating an intense dance atmosphere with experimental sound design.
            </p>
            <a href="#" className="btn btn-primary">
              Listen it!
            </a>
          </div>
        </div>
        <div className="home-card">
          <img src="https://i.ytimg.com/vi/zR5-HbFW6hc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBmWhi3dod0_CYfQop9xy1YWNCicw" alt="" />
          <div className="card-body">
            <h5 className="song-card-title">Song 4</h5>
            <p className="card-text">
              Energetic track symbolizing rise strength and rebellion with thunderous beats commanding vocals and inspiring lyrics driving unstoppable momentum forward.
            </p>
            <a href="#" className="btn btn-primary">
              Listen it!
            </a>
          </div>
        </div>

      </div>
    </>
  );
}

export default Home;
