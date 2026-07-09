import { useState } from "react";
import "../styles/Collapsible.css";

function Collapsible() {
  const [activeTab, setActiveTab] = useState("single");
  const [singleOpen, setSingleOpen] = useState(null);
  const [multipleOpen, setMultipleOpen] = useState([]);

  // Single Collapse
  const singleData = [
    {
      title: "Know your goals and Prioritize Wisely",
      content:
        "Goals give direction to your career. Prioritize your important work before less important tasks.",
    },
    {
      title: "Be focused and Eliminate Distractions",
      content:
        "Avoid unnecessary distractions while learning. Stay focused to improve productivity.",
    },
    {
      title: "Choose the right mentor to Succeed in career",
      content:
        "A good mentor provides guidance, shares experience, and helps you grow professionally.",
    },
  ];

  // Multiple Collapse
  const multipleData = [
    {
      title: "Collaborate with Colleagues",
      content: [
        "Teach and learn from each other",
        "Collaborate on lesson plans-Two minds are better than one.",
        "Build your own social network",
        "Get feedback regularly",
        "Work together to solve problems",
        "Become a teacher-leader",
        "Adopt a team mentality",
        "Ask for help",
        "Find a mentor",
        "Be open to new ideas",
      ],
    },
    {
      title: "Learn Anything Quickly",
      content: [
        "Learn by doing. Always play with the code while learning.",
        "Ask for help. You'll need it.",
        "TEACH SOMEONE ELSE",
        "FOCUS ON THE 20%",
        "Take notes",
        "Practice every day",
        "Build small projects",
        "Never stop learning",
      ],
    },
    {
      title: "Reasons People Give Up On Their Goals Too Early",
      content: [
        "Fear of failure",
        "Lack of patience",
        "Negative thinking",
        "Poor planning",
        "No consistency",
        "Listening to criticism",
      ],
    },
    {
      title: "Signs of Settling For Less In Life",
      content: [
        "Avoid challenges",
        "Fear of change",
        "Lack of confidence",
        "No long-term goals",
        "Accepting average results",
      ],
    },
  ];

  const toggleSingle = (index) => {
    setSingleOpen(singleOpen === index ? null : index);
  };

  const toggleMultiple = (index) => {
    if (multipleOpen.includes(index)) {
      setMultipleOpen(multipleOpen.filter((i) => i !== index));
    } else {
      setMultipleOpen([...multipleOpen, index]);
    }
  };

  return (
    <div className="collapse-page">

      <div className="page-header">
        <h2>Collapsible Content</h2>

        <div className="breadcrumb">
          Home &gt; More &gt; Collapsible Content
        </div>
      </div>

      <div className="collapse-card">

        <div className="tabs">
          <button
            className={activeTab === "single" ? "tab active" : "tab"}
            onClick={() => setActiveTab("single")}
          >
            Single Collapse
          </button>

          <button
            className={activeTab === "multiple" ? "tab active" : "tab"}
            onClick={() => setActiveTab("multiple")}
          >
            Multiple Collapse
          </button>
        </div>

        {/* Single Collapse */}

        {activeTab === "single" && (

          <div className="accordion">

            {singleData.map((item, index) => (

              <div className="accordion-item" key={index}>

                <div
                  className="accordion-header"
                  onClick={() => toggleSingle(index)}
                >
                  <span>{item.title}</span>
                  <span>{singleOpen === index ? "−" : "+"}</span>
                </div>

                {singleOpen === index && (

                  <div className="accordion-body">
                    <p>{item.content}</p>
                  </div>

                )}

              </div>

            ))}

          </div>

        )}

        {/* Multiple Collapse */}

        {activeTab === "multiple" && (

          <div className="accordion">

            {multipleData.map((item, index) => (

              <div className="accordion-item" key={index}>

                <div
                  className="accordion-header"
                  onClick={() => toggleMultiple(index)}
                >
                  <span>{item.title}</span>
                  <span>
                    {multipleOpen.includes(index) ? "−" : "+"}
                  </span>
                </div>

                {multipleOpen.includes(index) && (

                  <div className="accordion-body">

                    {item.content.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}

                  </div>

                )}

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Collapsible;