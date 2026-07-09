import { useState } from "react";
import "../styles/CssProperties.css";

function CssProperties() {
  const [activeTab, setActiveTab] = useState("links");

  return (
    <div className="css-page">

      <div className="page-header">
        <h2>Css Properties</h2>

        <div className="breadcrumb">
          Home &gt; More &gt; Css Properties
        </div>
      </div>

      <div className="css-card">

        <div className="tabs">

          <button
            className={activeTab === "links" ? "tab active" : "tab"}
            onClick={() => setActiveTab("links")}
          >
            Links
          </button>

          <button
            className={activeTab === "labels" ? "tab active" : "tab"}
            onClick={() => setActiveTab("labels")}
          >
            Labels
          </button>

          <button
            className={activeTab === "buttons" ? "tab active" : "tab"}
            onClick={() => setActiveTab("buttons")}
          >
            Buttons
          </button>

          <button
            className={activeTab === "alerts" ? "tab active" : "tab"}
            onClick={() => setActiveTab("alerts")}
          >
            Alerts
          </button>

          <button
            className={activeTab === "progress" ? "tab active" : "tab"}
            onClick={() => setActiveTab("progress")}
          >
            Progress Bars
          </button>

        </div>

        <div className="css-body">

          {/* LINKS */}

          {activeTab === "links" && (
            <div className="link-demo">

              <a href="https://google.com" className="red" target="_blank" rel="noreferrer">Link 1</a>

              <a href="https://facebook.com" className="blue" target="_blank" rel="noreferrer">Link 2</a>

              <a href="https://youtube.com" className="green" target="_blank" rel="noreferrer">Link 3</a>

              <a href="https://github.com" className="orange" target="_blank" rel="noreferrer">Link 4</a>

              <a href="https://jalatechnologies.com" className="purple" target="_blank" rel="noreferrer">Link 5</a>

            </div>
          )}

          {/* LABELS */}

          {activeTab === "labels" && (
            <div className="labels">

              <span className="label primary">Primary</span>
              <span className="label success">Success</span>
              <span className="label warning">Warning</span>
              <span className="label danger">Danger</span>
              <span className="label info">Info</span>

            </div>
          )}

          {/* BUTTONS */}

          {activeTab === "buttons" && (
            <div className="buttons">

              <button className="btn blue">Primary</button>
              <button className="btn green">Success</button>
              <button className="btn orange">Warning</button>
              <button className="btn red">Danger</button>

            </div>
          )}

          {/* ALERTS */}

          {activeTab === "alerts" && (
            <div className="alerts">

              <div className="alert success-alert">
                Success! Action completed.
              </div>

              <div className="alert warning-alert">
                Warning! Check your input.
              </div>

              <div className="alert danger-alert">
                Error! Something went wrong.
              </div>

            </div>
          )}

          {/* PROGRESS */}

          {activeTab === "progress" && (
            <div className="progress-demo">

              <div className="progress">
                <div className="progress-bar blue-bar" style={{ width: "30%" }}>
                  30%
                </div>
              </div>

              <div className="progress">
                <div className="progress-bar green-bar" style={{ width: "60%" }}>
                  60%
                </div>
              </div>

              <div className="progress">
                <div className="progress-bar orange-bar" style={{ width: "90%" }}>
                  90%
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default CssProperties;