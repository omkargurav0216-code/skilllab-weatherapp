import React from 'react'
import './About.css'
function About() {
  return (
    <>
    <div className="about-container">
      <div className="about-left">
        <h1>About Me</h1>

        <p>
          With our platform, it’s easy to find the right music or podcast for
          every moment — on your phone, your computer, your tablet and more.
        </p>

        <p>
          There are millions of tracks and episodes available. Whether you’re
          working, relaxing, or on the move, the right audio is always at your
          fingertips. Choose what you want to listen to, or discover something new.
        </p>

        <p>
          You can also explore collections from friends, artists, and creators,
          or create your own stations and just sit back.
        </p>

        <p>
          Soundtrack your life. Subscribe or listen for free.
        </p>

        <h2>Customer Service and Support</h2>

        <ol>
          <li>
            <a href="#">Help site</a> – Visit our help center to find answers and
            learn how to get the most out of your experience.
          </li>
        </ol>
      </div>

      <div className="about-right">
        <div className="section">
          <h2>Company HQ</h2>
          <p><strong>Company Name</strong></p>
          <p>Address</p>
          <p>City</p>
          <p>Country</p>
          <p>Email: test@company.com</p>
        </div>

        <div className="section">
          <h2>Global Offices</h2>

          <div className="office-grid">
            <div>
              <h3>Country1</h3>
              <p>Address</p>
              <p>City</p>
              <p>Pincode</p>
            </div>

            <div>
              <h3>Country2</h3>
              <p>Address</p>
              <p>City</p>
              <p>Pincode</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default About
