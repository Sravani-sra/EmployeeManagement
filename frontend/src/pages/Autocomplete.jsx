import { useState } from "react";
import "../styles/Autocomplete.css";

function Autocomplete() {
  const [activeTab, setActiveTab] = useState("single");
  const [value, setValue] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);

  const tags = [
    "Testing",
    "Java",
    ".Net",
    "Database",
    "React",
    "Python",
    "Django",
    "MySQL",
    "Oracle",
    "Selenium",
  ];

  const suggestions = tags.filter((tag) =>
    tag.toLowerCase().includes(value.toLowerCase())
  );

  const addTag = (tag) => {
    if (!selectedTags.includes(tag)) {
      setSelectedTags([...selectedTags, tag]);
    }
    setValue("");
  };

  return (
    <div className="autocomplete-page">

      <div className="page-header">
        <h2>Autocomplete</h2>

        <div className="breadcrumb">
          Home &gt; More &gt; Autocomplete
        </div>
      </div>

      <div className="autocomplete-card">

        <div className="tabs">

          <button
            className={activeTab === "single" ? "tab active" : "tab"}
            onClick={() => setActiveTab("single")}
          >
            Single Values
          </button>

          <button
            className={activeTab === "multiple" ? "tab active" : "tab"}
            onClick={() => setActiveTab("multiple")}
          >
            Multiple Values
          </button>

        </div>

        <div className="autocomplete-body">

          <label>Tags :</label>

          {activeTab === "single" ? (
            <>
              <input
                type="text"
                value={value}
                placeholder="Search..."
                onChange={(e) => setValue(e.target.value)}
              />

              {value && (
                <div className="suggestions">
                  {suggestions.map((tag) => (
                    <div
                      key={tag}
                      className="suggestion-item"
                      onClick={() => setValue(tag)}
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="tag-box">

                {selectedTags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}

                <input
                  type="text"
                  value={value}
                  placeholder="Search..."
                  onChange={(e) => setValue(e.target.value)}
                />

              </div>

              {value && (
                <div className="suggestions">
                  {suggestions.map((tag) => (
                    <div
                      key={tag}
                      className="suggestion-item"
                      onClick={() => addTag(tag)}
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

        </div>

      </div>

    </div>
  );
}

export default Autocomplete;