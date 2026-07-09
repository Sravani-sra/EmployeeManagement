import { useState } from "react";
import "../styles/Menu.css";

function Menu() {
  const [activeTab, setActiveTab] = useState("single");
  const [selectedMain, setSelectedMain] = useState("Testing");
  const [selectedSub, setSelectedSub] = useState("Selenium");

  const singleMenus = {
    Testing: [
      "Selenium",
      "Manual Testing",
      "DB Testing",
      "Unit Testing",
    ],

    Java: [
      "Core Java",
      "Spring",
      "Hibernate",
      "JDBC",
    ],

    ".Net": [
      "C#",
      "ASP.NET",
      "MVC",
      "Entity Framework",
    ],

    "Data Base": [
      "MySQL",
      "SQL Server",
      "Oracle",
      "MongoDB",
    ],
  };

  const subMenuMessages = {
    Selenium: "You Have Selected Selenium Menu Option.",
    "Manual Testing": "You Have Selected Manual Testing Menu Option.",
    "DB Testing": "You Have Selected DB Testing Menu Option.",
    "Unit Testing": "You Have Selected Unit Testing Menu Option.",

    "Core Java": "You Have Selected Core Java Menu Option.",
    Spring: "You Have Selected Spring Menu Option.",
    Hibernate: "You Have Selected Hibernate Menu Option.",
    JDBC: "You Have Selected JDBC Menu Option.",

    "C#": "You Have Selected C# Menu Option.",
    "ASP.NET": "You Have Selected ASP.NET Menu Option.",
    MVC: "You Have Selected MVC Menu Option.",
    "Entity Framework": "You Have Selected Entity Framework Menu Option.",

    MySQL: "You Have Selected MySQL Menu Option.",
    "SQL Server": "You Have Selected SQL Server Menu Option.",
    Oracle: "You Have Selected Oracle Menu Option.",
    MongoDB: "You Have Selected MongoDB Menu Option.",
  };

  return (
    <div className="menu-page">

      <div className="menu-header">
        <h2>Menu</h2>

        <div className="breadcrumb">
          Home &gt; More &gt; Menu
        </div>
      </div>

      <div className="menu-card">

        <div className="tabs">

          <button
            className={activeTab === "single" ? "tab active" : "tab"}
            onClick={() => {
              setActiveTab("single");
              setSelectedMain("Testing");
            }}
          >
            Single Menus
          </button>

          <button
            className={activeTab === "sub" ? "tab active" : "tab"}
            onClick={() => {
              setActiveTab("sub");
              setSelectedMain("Testing");
              setSelectedSub("Selenium");
            }}
          >
            Sub Menus
          </button>

        </div>

        {/* ---------------- SINGLE MENU ---------------- */}

        {activeTab === "single" && (

          <div className="menu-container">

            <div className="left-menu">

              {Object.keys(singleMenus).map((item) => (

                <div
                  key={item}
                  className={selectedMain === item ? "menu-box active" : "menu-box"}
                  onClick={() => setSelectedMain(item)}
                >
                  {item}
                </div>

              ))}

            </div>

            <div className="right-content">

              <h3>
                You Have Selected {selectedMain} Menu Option.
              </h3>

            </div>

          </div>

        )}

        {/* ---------------- SUB MENU ---------------- */}

        {activeTab === "sub" && (

          <div className="menu-container">

            {/* Left Main Menu */}

            <div className="left-menu">

              {Object.keys(singleMenus).map((item) => (

                <div
                  key={item}
                  className={selectedMain === item ? "menu-box active" : "menu-box"}
                  onClick={() => {
                    setSelectedMain(item);
                    setSelectedSub(singleMenus[item][0]);
                  }}
                >
                  {item}
                </div>

              ))}

            </div>

            {/* Middle Sub Menu */}

            <div className="middle-menu">

              {singleMenus[selectedMain].map((sub) => (

                <div
                  key={sub}
                  className={selectedSub === sub ? "menu-box active" : "menu-box"}
                  onClick={() => setSelectedSub(sub)}
                >
                  {sub}
                </div>

              ))}

            </div>

            {/* Right Message */}

            <div className="right-content">

              <h3>{subMenuMessages[selectedSub]}</h3>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default Menu;