import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import Modal from "react-modal";

const ThumbnailUploader = ({ onThumbnailChange }) => {
  const [image, setImage] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [thumbnail, setThumbnail] = useState(null);
  const [resize, setResize] = useState({ width: 0, height: 0 });

  // Load image
  const createImage = (url) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.addEventListener("load", () => resolve(img));
      img.addEventListener("error", (err) => reject(err));
      img.setAttribute("crossOrigin", "anonymous");
      img.src = url;
    });

  // Crop function
  async function getCroppedImg(imageSrc, crop, rotation = 0, resize = null) {
    const image = await createImage(imageSrc);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const rad = (rotation * Math.PI) / 180;

    canvas.width = crop.width;
    canvas.height = crop.height;

    ctx.translate(-crop.x, -crop.y);
    ctx.translate(image.width / 2, image.height / 2);
    ctx.rotate(rad);
    ctx.drawImage(image, -image.width / 2, -image.height / 2);
    ctx.rotate(-rad);
    ctx.translate(-image.width / 2, -image.height / 2);

    let output = canvas;
    if (resize?.width && resize?.height) {
      const resizeCanvas = document.createElement("canvas");
      resizeCanvas.width = resize.width;
      resizeCanvas.height = resize.height;
      const rctx = resizeCanvas.getContext("2d");
      rctx.drawImage(canvas, 0, 0, resize.width, resize.height);
      output = resizeCanvas;
    }
    return output.toDataURL("image/png");
  }

  const onCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImage(url);
      setIsEditing(true);
    }
  };

  const handleDone = async () => {
    if (!croppedAreaPixels) return;
    const croppedImage = await getCroppedImg(
      image,
      croppedAreaPixels,
      rotation,
      resize
    );
    setThumbnail(croppedImage);
    onThumbnailChange(croppedImage);
    setIsEditing(false);
  };

  const handleRemove = () => {
    setThumbnail(null);
    onThumbnailChange(null);
  };

  return (
    <div className="flex flex-col items-start">
      <input type="file" accept="image/*" onChange={handleFileChange} />

      {thumbnail && (
        <div className="relative mt-4">
          <img
            src={thumbnail}
            alt="Thumbnail"
            className="w-32 h-32 object-cover border rounded"
          />
          <button
            onClick={handleRemove}
            className="absolute top-0 right-0 bg-red-500 text-white px-1 rounded"
          >
            ✕
          </button>
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={isEditing} onRequestClose={() => setIsEditing(false)}>
        <h2 className="mb-2 text-lg">Edit Thumbnail</h2>
        <div className="relative w-full h-96 bg-black">
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            rotation={rotation}
            aspect={1} // square thumbnail
            onCropChange={setCrop}
            onCropComplete={onCropComplete}
            onZoomChange={setZoom}
            onRotationChange={setRotation}
          />
        </div>

        <div className="flex flex-col gap-2 mt-4">
          <label>Zoom</label>
          <input
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
          />
          <label>Rotation</label>
          <input
            type="range"
            min={0}
            max={360}
            step={1}
            value={rotation}
            onChange={(e) => setRotation(Number(e.target.value))}
          />
        </div>

        <div className="flex gap-2 mt-4">
          <button
            onClick={handleDone}
            className="bg-green-500 text-white px-3 py-1 rounded"
          >
            Done
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Cancel
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ThumbnailUploader;
