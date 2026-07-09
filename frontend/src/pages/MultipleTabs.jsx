import { useState } from "react";
import "../styles/MultipleTabs.css";

function MultipleTabs() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="multiple-tabs-page">

      {loading && (
        <div className="loading">
          Loading...
        </div>
      )}

      <iframe
        title="JALA Academy"
        src="http://localhost:5173/Account/Login"
        className="multiple-tabs-frame"
        onLoad={() => setLoading(false)}
      />

    </div>
  );
}

export default MultipleTabs;