import { useState } from "react";
import "../styles/Slider.css";

function Slider() {
  const [value, setValue] = useState(5);

  return (
    <div className="slider-page">

      <div className="page-header">
        <h2>Slider</h2>

        <div className="breadcrumb">
          Home &gt; More &gt; Slider
        </div>
      </div>

      <div className="slider-card">

        <div className="tabs">
          <button className="tab active">
            Slider
          </button>
        </div>

        <div className="slider-body">

          <input
            type="range"
            min="0"
            max="100"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="slider"
          />

          <p className="slider-value">
            Current Slider Value: <strong>{value}</strong>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Slider;