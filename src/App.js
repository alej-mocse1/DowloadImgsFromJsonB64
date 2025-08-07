import React, { useState } from "react";

function App() {
  const [images, setImages] = useState([]);

const handleFileUpload = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const json = JSON.parse(event.target.result);
      // Si el JSON es un objeto, conviértelo en array
      if (Array.isArray(json)) {
        setImages(json);
      } else {
        setImages([json]);
      }
    } catch (error) {
      alert("El archivo no es un JSON válido.");
    }
  };
  reader.readAsText(file);
};

  const downloadImage = (name, base64) => {
    const link = document.createElement("a");
    link.href = `data:image/png;base64,${base64}`;
    link.download = `${name}.png`;
    link.click();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Descargar Imágenes desde JSON</h2>
      <input type="file" accept=".json" onChange={handleFileUpload} />
      <div style={{ marginTop: 20 }}>
        {images?.map((img, index) => (
          <div key={index} style={{ marginBottom: 20 }}>
            <p>{img.name}</p>
            <img
              src={`data:image/png;base64,${img.base64}`}
              alt={img.name}
              style={{ maxWidth: 200, display: "block", marginBottom: 10 }}
            />
            <button onClick={() => downloadImage(img.name, img.base64)}>
              Descargar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
