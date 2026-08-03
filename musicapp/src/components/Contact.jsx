import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container container-fluid">
      <div className="row">

        <div className="col-md-4 mb-4">
          <div className="list-group custom-list">
            <div className="list-group-item active">General Inquiry</div>
            <div className="list-group-item">Business</div>
            <div className="list-group-item">Support</div>
            <div className="list-group-item">Offices</div>
          </div>
        </div>

        <div className="col-md-8">
          <div className="content-card">

            <section>
              <h4>General Inquiry</h4>
              <p>
                For general questions, reach out via email and we’ll respond within 24 hours.
              </p>
              <p><strong>Email:</strong> test@company.com</p>
            </section>

            <section>
              <h4>Business</h4>
              <p>
                Interested in partnerships or collaborations? Contact our business team.
              </p>
              <p><strong>Email:</strong> business@company.com</p>
            </section>

            <section>
              <h4>Support</h4>
              <p>
                Need help with your account or service? Our support team is available 24/7.
              </p>
              <p><strong>Email:</strong> support@company.com</p>
            </section>

            <section>
              <h4>Global Offices</h4>
              <p>We operate globally with offices in:</p>
              <ul>
                <li>India</li>
                <li>Japan</li>
              </ul>
            </section>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;