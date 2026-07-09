import "../styles/Popups.css";

function Popups() {

  // Popup One
  const popupOne = () => {
    window.open(
      "https://www.google.com",
      "_blank",
      "width=500,height=500"
    );
  };

  // Popup Two
  const popupTwo = () => {
    window.open(
      "https://www.wikipedia.org",
      "_blank",
      "width=600,height=500"
    );
  };

  // Popup Three
  const popupThree = () => {
    window.open(
      "https://www.github.com",
      "_blank",
      "width=700,height=550"
    );
  };

  // Popup Duplicate
  const popupDuplicate = () => {
    window.open(
      window.location.href,
      "_blank",
      "width=600,height=600"
    );
  };

  // Duplicate Tab
  const duplicateTab = () => {
    window.open(window.location.href, "_blank");
  };

  // In Window Popup
  const inWindowPopup = () => {
    window.open(
      "https://www.google.com",
      "popup",
      "width=450,height=500,left=300,top=100"
    );
  };

  // Alert
  const alertBox = () => {
    alert("Welcome to Magnus!");
  };

  // Confirm
  const confirmBox = () => {
    const result = window.confirm("Do you want to continue?");

    if (result) {
      alert("You clicked OK");
    } else {
      alert("You clicked Cancel");
    }
  };

  // Prompt
  const promptBox = () => {
    const name = window.prompt("Enter your name");

    if (name) {
      alert(`Welcome ${name}`);
    }
  };

  return (
    <div className="popup-page">

      <div className="page-header">
        <h2>Popup</h2>

        <div className="breadcrumb">
          Home &gt; More &gt; Popup
        </div>
      </div>

      <div className="popup-card">

        <div className="tab-header">
          <span className="active-tab">
            Popups
          </span>
        </div>

        <div className="popup-grid">

          <button onClick={popupOne}>
            Popup One
          </button>

          <button onClick={popupTwo}>
            Popup Two
          </button>

          <button onClick={popupThree}>
            Popup Three
          </button>

          <button onClick={popupDuplicate}>
            Popup Duplicate
          </button>

          <button onClick={duplicateTab}>
            Duplicate Tab
          </button>

          <button onClick={inWindowPopup}>
            In Window Popup
          </button>

          <button onClick={alertBox}>
            Alert Box
          </button>

          <button onClick={confirmBox}>
            Confirm Box
          </button>

          <button onClick={promptBox}>
            Prompt Box
          </button>

        </div>

      </div>

    </div>
  );
}

export default Popups;