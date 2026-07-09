import { useState } from "react";
import "../styles/Images.css";

function Images() {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [images, setImages] = useState([]);

  const handleUpload = () => {
    if (!file || fileName.trim() === "") {
      alert("Please select an image and enter file name");
      return;
    }

    const image = {
      id: Date.now(),
      name: fileName,
      imageName: file.name,
      url: URL.createObjectURL(file),
    };

    setImages([...images, image]);
    setFile(null);
    setFileName("");

    document.getElementById("imageInput").value = "";
  };

  const handleDelete = (id) => {
    setImages(images.filter((img) => img.id !== id));
  };

  return (
    <div className="images-page">

      <div className="page-header">
        <h2>Uploading/Downloading Image</h2>

        <div className="breadcrumb">
          Home &gt; More &gt; Images
        </div>
      </div>

      <div className="images-card">

        <div className="upload-section">

          <div className="field">
            <label>Select File :</label>

            <input
              id="imageInput"
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

          <div className="field">
            <label>File Name :</label>

            <input
              type="text"
              placeholder="File Name"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
            />
          </div>

          <button
            className="upload-btn"
            onClick={handleUpload}
          >
            Upload
          </button>

        </div>

        <h3 className="list-title">List Of Images :</h3>

        <div className="image-list">

          {images.map((img) => (

            <div className="image-card" key={img.id}>

              <div className="image-header">

                <span>{img.imageName}</span>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(img.id)}
                >
                  ✖
                </button>

              </div>

              <img
                src={img.url}
                alt={img.name}
              />

              <p>{img.name}</p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Images;