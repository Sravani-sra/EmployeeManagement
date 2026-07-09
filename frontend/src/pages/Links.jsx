import { useState } from "react";
import "../styles/Links.css";

function Links() {
  const [activeTab, setActiveTab] = useState("working");

  const openLink = (url) => {
    window.open(url, "_blank");
  };

  return (
    <div className="links-page">

      <div className="page-header">
        <h2>Links</h2>

        <div className="breadcrumb">
          Home &gt; More &gt; Links
        </div>
      </div>

      <div className="links-card">

        {/* Tabs */}

        <div className="tabs">

          <button
            className={activeTab === "working" ? "tab active" : "tab"}
            onClick={() => setActiveTab("working")}
          >
            Working Links
          </button>

          <button
            className={activeTab === "broken" ? "tab active" : "tab"}
            onClick={() => setActiveTab("broken")}
          >
            Broken Links
          </button>

          <button
            className={activeTab === "image" ? "tab active" : "tab"}
            onClick={() => setActiveTab("image")}
          >
            Image Links
          </button>

          <button
            className={activeTab === "status" ? "tab active" : "tab"}
            onClick={() => setActiveTab("status")}
          >
            Status Codes
          </button>

        </div>

        <div className="links-body">

          {/* Working Links */}

          {activeTab === "working" && (
            <div className="working-links">

              <a
                href="https://www.google.com"
                target="_blank"
                rel="noreferrer"
                className="red"
              >
                Link 1
              </a>

              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noreferrer"
                className="blue"
              >
                Link 2
              </a>

              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
                className="green"
              >
                Link 3
              </a>

            </div>
          )}

          {/* Broken Links */}

          {activeTab === "broken" && (
            <div className="working-links">

              <a href="/xyz" className="red">
                 Link 1
              </a>

              <a href="/abcd" className="blue">
                 Link 2
              </a>

            </div>
          )}

          {/* Image Links */}
{activeTab === "image" && (
  <div className="image-links">

    <a
      href="https://growictech.com/"
      target="_blank"
      rel="noreferrer"
    >
      <img
        src="/images/growic.png"
        alt="Growic"
      />
    </a>

    <a
      href="https://www.linkedin.com/"
      target="_blank"
      rel="noreferrer"
    >
      <img
        src="/images/linkedin.png"
        alt="LinkedIn"
      />
    </a>

    <a
      href="https://www.google.com/"
      target="_blank"
      rel="noreferrer"
    >
      <img
        src="/images/google.png"
        alt="Google"
      />
    </a>

    <a
      href="https://www.jalatechnologies.com/"
      target="_blank"
      rel="noreferrer"
    >
      <img
        src="/images/jala.png"
        alt="JALA"
      />
    </a>

  </div>
)}

          {/* Status Codes */}

          {activeTab === "status" && (
  <div className="status-links">

    <a
      href="https://restapitutorial.com/httpstatuscodes"
      target="_blank"
      rel="noopener noreferrer"
    >
      200
    </a>

    <a
      href="https://restapitutorial.com/httpstatuscodes"
      target="_blank"
      rel="noopener noreferrer"
    >
      301
    </a>

    <a
      href="https://restapitutorial.com/httpstatuscodes"
      target="_blank"
      rel="noopener noreferrer"
    >
      404
    </a>

    <a
      href="https://restapitutorial.com/httpstatuscodes"
      target="_blank"
      rel="noopener noreferrer"
    >
      500
    </a>

  </div>
)}

        </div>

      </div>

    </div>
  );
}

export default Links;