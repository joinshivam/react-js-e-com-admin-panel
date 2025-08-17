import React, { useState } from "react";

const ImageUploader = ({ onImagesChange, isMultiple = true }) => {
  const [images, setImages] = useState([]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));
    const updatedImages = isMultiple ? [...images, ...newImages] : [newImages[0]];
    setImages(updatedImages);
    onImagesChange(updatedImages.map((img) => img.file));
  };

  const handleRemove = (index) => {
    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
    onImagesChange(updatedImages.map((img) => img.file));
  };

  return (
    <div className="flex flex-col items-start">
      <input type="file" accept="image/*" onChange={handleFileChange} multiple={isMultiple} />

      {/* Thumbnails */}
      {images.length > 0 && (
        <div className="flex gap-2 flex-wrap mt-4">
          {images.map((img, i) => (
            <div key={i} className="relative">
              <img
                src={img.url}
                alt={`Uploaded ${i}`}
                className="w-24 h-24 object-cover border rounded"
              />
              <button
                onClick={() => handleRemove(i)}
                className="absolute top-0 right-0 bg-red-500 text-white px-1 rounded"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
