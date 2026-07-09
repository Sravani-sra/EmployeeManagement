import "../styles/IFrames.css";

function IFrames() {
  return (
    <div className="iframe-page">

      <div className="page-header">
        <h2>iFrames</h2>

        <div className="breadcrumb">
          Home &gt; More &gt; iFrames
        </div>
      </div>

      <div className="iframe-card">

        <div className="tab-header">
          <span className="active-tab">IFrames</span>
        </div>

        <div className="iframe-content">

          {/* Frame One */}
          <h1 className="frame-title">Frame One</h1>

          <div className="space"></div>

          {/* Frame Two */}
          <h1 className="frame-title">Frame Two</h1>

          <iframe
            title="Frame Two"
            src="http://localhost:5173/dashboard/home"
            className="frame-two"
          ></iframe>

          <div className="space"></div>

          {/* Frame Three */}
          <h1 className="frame-title">Frame Three</h1>

        </div>

      </div>

    </div>
  );
}

export default IFrames;