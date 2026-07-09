import { useState } from "react";
import "../styles/Tooltips.css";

function Tooltips() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="tooltip-page">

      <div className="page-header">
        <h2>Tooltip</h2>

        <div className="breadcrumb">
          Home &gt; More &gt; Tooltip
        </div>
      </div>

      <div className="tooltip-card">

        <div className="tabs">
          <button className="tab active">
            Tooltips
          </button>
        </div>

        <div className="tooltip-body">

          <div
            className="tooltip-wrapper"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <button className="tooltip-btn">
              Check the Tooltip Before You Click.
            </button>

            {showTooltip && (
              <div className="custom-tooltip">
                Thank you for being here!
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}

export default Tooltips;