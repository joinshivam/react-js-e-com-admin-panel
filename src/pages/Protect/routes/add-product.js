import { useState } from "react";
import Papa from "papaparse";
import ImageUploader from "./utils/Image";
import ThumbnailUploader from "./utils/ThumbUploader";

const SUBCATEGORIES = {
  fashion: ["Men", "Women", "Kids", "Footwear", "Accessories"],
  electronics: ["Mobiles", "Laptops", "Audio", "Cameras", "Accessories"],
};

export default function AddProduct() {
  const [mode, setMode] = useState("single");
  const [step, setStep] = useState(0);
  const [sheetLink, setSheetLink] = useState("");
  const [sheetData, setSheetData] = useState([]);
  const [sheetErrors, setSheetErrors] = useState([]);
  const maxTags = 7;

  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    upc: "",
    brand: "",
    category: "",
    subCategory: "",
    vendor: "",
    costPrice: "",
    sellingPrice: "",
    discount: "",
    finalPrice: 0,
    stockQty: "",
    unit: "",
    description: "",
    images: [],
    thumbnail: null,
    slug: "",
    seoTitle: "",
    tags: [],
    seoDescription: "",
    upload: "",
    status: "",
  });

  // 🔹 Helpers
  const sanitizeText = (text) =>
    text ? text.toString().trim().replace(/\s+/g, " ") : "";
  const sanitizeNumber = (num) =>
    num ? Number(num.toString().replace(/[^0-9.]/g, "")) : 0;

  // 🔹 CSV Validation
  const validateSheetData = (data) => {
    let errors = [];
    let seenSKUs = new Set();

    const validated = data.map((item, index) => {
      let row = {
        name: sanitizeText(item.name),
        sku: sanitizeText(item.sku).toUpperCase(),
        costPrice: sanitizeNumber(item.costPrice),
        sellingPrice: sanitizeNumber(item.sellingPrice),
        discount: sanitizeNumber(item.discount),
        finalPrice: sanitizeNumber(item.finalPrice),
        stockQty: sanitizeNumber(item.stockQty),
        unit: sanitizeText(item.unit),
        image: sanitizeText(item.image),
      };

      // Validation rules
      if (!row.name) errors.push(`Row ${index + 1}: Missing product name`);
      if (!row.sku) errors.push(`Row ${index + 1}: Missing SKU`);
      if (seenSKUs.has(row.sku))
        errors.push(`Row ${index + 1}: Duplicate SKU (${row.sku})`);
      seenSKUs.add(row.sku);

      if (row.sellingPrice <= row.costPrice || row.finalPrice <= row.costPrice) {
        errors.push(
          `Row ${index + 1}: Selling/Final price must be greater than cost price`
        );
      }

      return row;
    });

    return { validated, errors };
  };

  // 🔹 CSV Upload
  const handleSheetUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        const { validated, errors } = validateSheetData(results.data);
        setSheetErrors(errors);
        setSheetData(validated);
      },
    });
  };

  // 🔹 Upload to DB (Mock)
  const uploadToDatabase = async () => {
    if (sheetErrors.length > 0) {
      alert("Fix sheet errors before uploading!");
      return;
    }
    if (sheetData.length === 0) {
      alert("No sheet data to upload");
      return;
    }

    try {
      alert("All sheet products inserted successfully!");
    } catch (err) {
      alert("Server error: " + err.message);
    }
  };

  // 🔹 Google Sheet Import
  const handleGoogleSheetImport = () => {
    if (!sheetLink.includes("/d/")) {
      alert("Invalid Google Sheet link");
      return;
    }

    const sheetId = sheetLink.split("/d/")[1]?.split("/")[0];
    const sheetUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv`;

    fetch(sheetUrl)
      .then((res) => res.text())
      .then((sheetText) => {
        Papa.parse(sheetText, {
          header: true,
          skipEmptyLines: true,
          complete: function (results) {
            const { validated, errors } = validateSheetData(results.data);
            setSheetErrors(errors);
            setSheetData(validated);
          },
        });
      })
      .catch(() =>
        alert("Failed to fetch Google Sheet. Make sure it is public.")
      );
  };

  // 🔹 Steps
  const steps = ["Basic Info", "Pricing & Inventory", "Images", "SEO", "Status", "Review"];

  // 🔹 File Validation
  const validateFile = (file, allowedExtensions) => {
    const ext = file.name.split(".").pop().toLowerCase();
    return allowedExtensions.includes(ext);
  };

  // 🔹 Slug Generator
  const generateSlug = (text) =>
    text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/[\s\W-]+/g, "-")
      .replace(/^-+|-+$/g, "");

  // 🔹 Form Change Handler
  const handleChange = (e) => {
    let { name, value, files } = e.target;
    let updatedData = { ...formData };

    if (files) {
      if (name === "thumbnail") {
        if (!validateFile(files[0], ["jpg", "jpeg", "png", "webp"])) {
          alert("Invalid thumbnail format! Use jpg, jpeg, png, or webp.");
          return;
        }
        updatedData.thumbnail = files[0];
      } else if (name === "images") {
        const validImages = Array.from(files).filter((f) =>
          validateFile(f, ["jpg", "jpeg", "png", "webp"])
        );
        if (validImages.length !== files.length) {
          alert("Some images have invalid format!");
        }
        updatedData.images = [...updatedData.images, ...validImages];
      }
      setFormData(updatedData);
      return;
    }
    if (name === "category") {
      updatedData.category = value.toLowerCase();
      updatedData.subCategory = "";
      setFormData(updatedData);
      return;
    }

    if (name === "subCategory") {
      updatedData.subCategory = value;
      setFormData(updatedData);
      return;
    }

    if (["costPrice", "sellingPrice", "discount", "finalPrice"].includes(name)) {
      value = value.replace(/[^0-9.]/g, "");
      const dotCount = (value.match(/\./g) || []).length;
      if (dotCount > 1) value = value.replace(/\.(?=.*\.)/g, "");
    }

    if (["stockQty"].includes(name)) value = value.replace(/[^0-9]/g, "");
    if (name === "slug")
      value = value.toLowerCase().replace(/[^a-z0-9-]/g, "").replace(/--+/g, "-");
    if (name === "sku")
      value = value.toUpperCase().replace(/[^A-Z0-9-]/g, "");

    if (name === "name") {
      updatedData.name = value;
      updatedData.sku =
        value.trim().replace(/\s+/g, "-").toUpperCase() +
        "-" +
        Date.now().toString().slice(-5);
      updatedData.slug = generateSlug(value);
    } else {
      updatedData[name] = value;
    }

    if (["costPrice", "sellingPrice", "discount", "stockQty"].includes(name)) {
      const cost = Number(updatedData.costPrice) || 0;
      const selling = Number(updatedData.sellingPrice) || 0;
      const discount = Number(updatedData.discount) || 0;

      let finalPrice = selling;
      if (discount > 0) {
        finalPrice = selling - (selling * discount) / 100;
      }
      updatedData.finalPrice = Number(finalPrice.toFixed(2));
    }

    setFormData(updatedData);
  };
  const handleImagesChange = (imgs) => {
    setFormData((prev) => ({ ...prev, images: imgs }));
  };
  const handleThumbnailChange = (file) => {
    setFormData((prev) => ({ ...prev, thumbnail: file }));
  };


  // 🔹 Submit Handler
  const handleSubmit = () => {
    const cost = Number(formData.costPrice) || 0;
    const selling = Number(formData.sellingPrice) || 0;
    const final = Number(formData.finalPrice) || 0;

    if (!formData.category) {
      alert("Please select a category.");
      return;
    }
    if (!formData.subCategory) {
      alert("Please select a subcategory.");
      return;
    }
    if (selling <= cost || final <= cost) {
      alert("Error: Selling Price and Final Price must be greater than Cost Price!");
      return;
    }
    if (final === 0) {
      alert("Error: Final Price cannot be 0!");
      return;
    }

    console.log("Final Product Data:", formData);
    alert("Product added successfully!");
  };
  const handleTagInput = (e) => {
    if ((e.key === "Enter" || e.key === ",") && e.target.value.trim()) {
      e.preventDefault();
      addTag(e.target.value.trim());
      e.target.value = "";
    }
  };

  const handleBlur = (e) => {
    if (e.target.value.trim()) {
      addTag(e.target.value.trim());
      e.target.value = "";
    }
  };

  const addTag = (tag) => {
    if (formData.tags.length >= maxTags) {
      alert(`You can only add up to ${maxTags} tags`);
      return;
    }
    if (!formData.tags.includes(tag)) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tag],
      });
    }
  };

  const removeTag = (removeIndex) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((_, i) => i !== removeIndex),
    });
  };



  return (
    <div className="max-w-4xl mx-auto p-6 border rounded-lg shadow-md bg-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Add New Product</h1>
        <select
          className="border px-3 py-2 rounded-lg"
          value={mode}
          onChange={(e) => setMode(e.target.value)}
        >
          <option value="single">Single Product</option>
          <option value="csv">Bulk Add via CSV</option>
          <option value="google">Google Sheets Import</option>
          <option value="db">Database Import</option>
        </select>
      </div>

      {/* --- Modes --- */}
      {mode === "single" && (
        <>
          {/* Tabs */}
          <div className="flex border-b mb-4">
            {steps.map((label, index) => (
              <button
                key={label}
                onClick={() => setStep(index)}
                className={`px-4 py-2 text-sm font-medium ${step === index
                  ? "border-b-2 border-blue-500 text-blue-600"
                  : "text-gray-500"
                  }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Form Steps */}
          {/* Step Content */}
          <div className="space-y-4">
            {step === 0 && (
              <>
                <div className="space-y-2">
                  <input
                    name="name"
                    placeholder="Product Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="border w-full p-2 rounded"
                  />
                  <p className="text-xs text-gray-500"></p>
                </div>
                <div className="space=y-2">
                  <input
                    name="slug"
                    placeholder="auto generated slug"
                    value={formData.slug}
                    readOnly
                    className="border w-full p-2 rounded"
                  />
                  <p className="text-xs text-gray-500"></p>
                </div>
                <div className="space-y-2">
                  <input
                    name="sku"
                    placeholder="SKU"
                    value={formData.sku}
                    onChange={handleChange}
                    className="border w-full p-2 rounded"
                  />
                  <p className="text-xs text-gray-500"></p>
                </div>
                <div className="space-y-2">
                  <input
                    name="upc"
                    placeholder="UPC / ISBN"
                    value={formData.upc}
                    onChange={handleChange}
                    className="border w-full p-2 rounded"
                  />
                  <p className="text-xs text-gray-500"></p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <select
                      name="brand"
                      className="w-full border p-2 rounded"
                      value={formData.brand}
                      onChange={handleChange}
                    >
                      <option value="">Select Brand</option>
                      <option value="Nike">Nike</option>
                      <option value="Adidas">Adidas</option>
                    </select>
                    <p className="text-xs text-gray-500"></p>
                  </div>
                  <div className="space-y-2">
                    <select
                      name="category"
                      className="w-full border p-2 rounded"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      <option value="">Select Category</option>
                      <option value="fashion">Fashion</option>
                      <option value="electronics">Electronics</option>
                    </select>
                  </div>
                </div>
                {formData.category && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select
                      name="subCategory"
                      className="border p-2 rounded"
                      value={formData.subCategory}
                      onChange={handleChange}
                    >
                      <option value="">Select SubCategory</option>
                      {(SUBCATEGORIES[formData.category] || []).map((sub) => (
                        <option key={sub} value={sub}>
                          {sub}
                        </option>
                      ))}
                    </select>
                    <div className="space-y-2">
                      <input
                        readOnly
                        className="border p-2 rounded bg-gray-50"
                        value={
                          formData.subCategory
                            ? `${formData.category}/${formData.subCategory}`
                            : `${formData.category}/`
                        }
                        title="Category/SubCategory (display only)"
                      />
                      <p className="text-xs text-gray-500"></p>
                    </div>
                  </div>
                )}
                <div className="space-y-2">
                  <input
                    name="vendor"
                    placeholder="Vendor"
                    value={formData.vendor}
                    onChange={handleChange}
                    className="border w-full p-2 rounded"
                  />
                  <p className="text-xs text-gray-500"></p>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div className="space-y-2">
                  <input
                    name="costPrice"
                    placeholder="Cost Price"
                    value={formData.costPrice}
                    onChange={handleChange}
                    className="border w-full p-2 rounded"
                  />
                  <p className="text-xs text-gray-600"></p>
                </div>
                <div className="space-y-2">
                  <input
                    name="sellingPrice"
                    placeholder="Selling Price"
                    value={formData.sellingPrice}
                    onChange={handleChange}
                    className="border w-full p-2 rounded"
                  />
                  <p className="text-xs text-gray-500"></p>
                </div>
                <div className="space-y-2">
                  <input
                    name="discount"
                    placeholder="Discount (%)"
                    value={formData.discount}
                    onChange={handleChange}
                    className="border w-full p-2 rounded"
                  />
                  <p className="text-xs text-gray-500"></p>
                </div>
                <div className="space-y-2">
                  <input
                    name="finalPrice"
                    placeholder="Final Price"
                    value={formData.finalPrice}
                    onChange={handleChange}
                    className="border w-full p-2 rounded"
                  />
                  <p className="text-xs text-gray-500"></p>
                </div>
                <div className="space-y-2">
                  <input
                    name="stockQty"
                    placeholder="Stock Quantity"
                    value={formData.stockQty}
                    onChange={handleChange}
                    className="border w-full p-2 rounded"
                  />
                  <p className="text-sm text-gray-500"></p>
                </div>
                <div className="space-y-2">
                  <input
                    name="unit"
                    placeholder="Unit (e.g. 1kg, 500ml)"
                    value={formData.unit}
                    onChange={handleChange}
                    className="border w-full p-2 rounded"
                  />
                  <p className="text-sm text-gray-500"></p>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-2">
                  <div>
                    <label>Thumbnail Image:</label>
                    <ThumbnailUploader onThumbnailChange={handleThumbnailChange} />
                    {/* <input
                      type="file"
                      name="thumbnail"
                      onChange={handleChange}
                      accept="image/*"
                      className="border w-full p-2 rounded"
                    /> */}
                  </div>
                  <p className="seo-titleError text-xs text-gray-500"></p>
                </div>
                <div className="space-y-2">
                  <div>
                    <label>Product Images:</label>
                    <ImageUploader onImagesChange={handleImagesChange} />
                    {/* <input
                      type="file"
                      name="images"
                      onChange={handleChange}
                      multiple
                      accept="image/*"
                      className="border w-full p-2 rounded"
                    /> */}
                  </div>
                  <p className="seo-titleError text-xs text-gray-500"></p>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="space-y-2">
                  <input
                    name="seoTitle"
                    placeholder="SEO Title"
                    value={formData.seoTitle}
                    onChange={handleChange}
                    className="border w-full p-2 rounded"
                  />
                  <p className="seo-titleError text-xs text-gray-500">

                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2 border px-2 py-2 rounded">
                    {formData.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="flex items-center bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-sm"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(index)}
                          className="ml-2 text-gray-600 font-bold"
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                    {formData.tags.length < maxTags && (
                      <input
                        type="text"
                        placeholder="Enter tags..."
                        onKeyDown={handleTagInput}
                        onBlur={handleBlur}
                        className="flex-1 border-none outline-none focus:ring-0 text-sm px-2"
                      />
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    Enter comma or press Enter to add a tag (max {maxTags})
                  </p>
                </div>
                <div className="space-y-2">
                  <textarea
                    name="seoDescription"
                    placeholder="SEO Description"
                    value={formData.seoDescription}
                    onChange={handleChange}
                    className="border w-full p-2 rounded"
                  ></textarea>
                  <p className="text-xs text-gray-500">
                    Enter comma or press Enter to add a tag (max {maxTags})
                  </p>


                </div>
              </>
            )}
            {step === 4 && (
              <>
                <div className="space-y-2">
                  <select
                    name="upload"
                    className="w-full border p-2 rounded"
                    value={formData.upload}
                    onChange={handleChange}
                  >
                    <option value="">Select Upload Status</option>
                    <option value="public" selected="true">Public Product</option>
                    <option value="unlisted">Unlisted Product</option>
                    <option value="private">Private Product</option>
                  </select>
                  <p className="seo-titleError text-xs text-gray-500">

                  </p>
                </div>

                <div className="space-y-2">
                  <select
                    name="status"
                    className="w-full border p-2 rounded"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="">Product Status</option>
                    <option value="default">default</option>
                    <option value="oos" selected>OUT OF STOCK</option>
                    <option value="hide">Hide</option>
                  </select>
                  <p className="seo-titleError text-xs text-gray-500">

                  </p>
                </div>

              </>
            )}

            {step === 5 && (
              <div className="space-y-2">
                <div>
                  <h2 className="text-lg font-semibold mb-2">Review Details</h2>
                  <pre className="bg-gray-100 p-4 rounded overflow-x-auto">
                    {JSON.stringify(formData, null, 2)}
                  </pre>
                </div>
                <p className="seo-titleError text-xs text-gray-500"></p>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <button
              disabled={step === 0}
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
            >
              Previous
            </button>
            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-4 py-2 bg-blue-500 text-white rounded"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-green-500 text-white rounded"
              >
                Add Product
              </button>
            )}
          </div>
        </>
      )}

      {mode === "csv" && (
        <div className="space-y-4">
          <input
            type="file"
            accept=".csv"
            onChange={handleSheetUpload}
            className="border px-3 py-2 rounded w-full"
          />

          {sheetErrors.length > 0 && (
            <div className="bg-red-100 text-red-700 p-3 rounded">
              <ul>
                {sheetErrors.map((err, i) => (
                  <li key={i}>⚠ {err}</li>
                ))}
              </ul>
            </div>
          )}

          {sheetData.length > 0 && (
            <div className="overflow-x-auto">
              <table className="table-auto border-collapse border border-gray-300 w-full text-left">
                <thead>
                  <tr>
                    {Object.keys(sheetData[0]).map((key) => (
                      <th key={key} className="border px-2 py-1 bg-gray-100">
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sheetData.map((row, i) => (
                    <tr key={i}>
                      {Object.values(row).map((val, j) => (
                        <td key={j} className="border px-2 py-1">
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>

              <button
                onClick={uploadToDatabase}
                className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
              >
                Upload to Database
              </button>
            </div>
          )}
        </div>
      )}

      {mode === "google" && (
        <div className="space-y-2">
          <input
            type="text"
            placeholder="Enter Google Sheet URL"
            value={sheetLink}
            onChange={(e) => setSheetLink(e.target.value)}
            className="border px-3 py-2 rounded w-full"
          />
          <button
            onClick={handleGoogleSheetImport}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          >
            Import from Google Sheets
          </button>
        </div>
      )}

      {mode === "db" && (
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-bold mb-4">.DB Import</h2>
          <input type="file" accept=".db" />
        </div>
      )}
    </div>
  );
}
