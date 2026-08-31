import { useState } from "react";
import { useNavigate } from "react-router-dom";
import productApi from "../../api/productApi";
import categories from "../../data/categories";
import PageHeader from "../../components/common/PageHeader";
import Button from "../../components/common/Button";

export default function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    category: "",
    description: "",
    price: "",
    stock: "",
    inStock: true,
    featured: false,
    image: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Product name is required";
    if (!form.category) newErrors.category = "Category is required";
    if (!form.description.trim()) newErrors.description = "Description is required";
    if (!form.price || Number(form.price) <= 0) newErrors.price = "Valid price is required";
    if (!form.stock || Number(form.stock) < 0) newErrors.stock = "Valid stock amount is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      await productApi.addProduct({
        name: form.name,
        category: form.category,
        description: form.description,
        price: Number(form.price),
        stock: Number(form.stock),
        available: form.inStock,
        featured: form.featured,
        imageUrl: form.image || "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&h=500&fit=crop",
      });
      navigate("/admin/products");
    } catch (error) {
      setSubmitError(error.message || "Failed to add product");
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader title="Add Product" subtitle="Add a new product to your catalog" />

      <div className="container-custom py-8 sm:py-12">
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-brand-brown mb-1.5">Product Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} className="input-field" placeholder="Enter product name" />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-brown mb-1.5">Category</label>
              <select name="category" value={form.category} onChange={handleChange} className="input-field">
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
              {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-brown mb-1.5">Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="input-field resize-none" placeholder="Enter product description" />
              {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-brand-brown mb-1.5">Price (NGN)</label>
                <input type="number" name="price" value={form.price} onChange={handleChange} className="input-field" placeholder="0" min="0" />
                {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-brown mb-1.5">Stock</label>
                <input type="number" name="stock" value={form.stock} onChange={handleChange} className="input-field" placeholder="0" min="0" />
                {errors.stock && <p className="text-xs text-red-500 mt-1">{errors.stock}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-brown mb-1.5">Image URL</label>
              <input type="url" name="image" value={form.image} onChange={handleChange} className="input-field" placeholder="https://example.com/image.jpg" />
            </div>

            <div className="flex flex-wrap gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="inStock" checked={form.inStock} onChange={handleChange} className="accent-brand-gold w-4 h-4" />
                <span className="text-sm text-brand-brown">In Stock</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} className="accent-brand-gold w-4 h-4" />
                <span className="text-sm text-brand-brown">Featured Product</span>
              </label>
            </div>

            {submitError && (
              <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600">
                {submitError}
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <Button type="submit" variant="primary" size="md" disabled={submitting}>
                {submitting ? "Adding..." : "Add Product"}
              </Button>
              <Button type="button" variant="outline" size="md" onClick={() => navigate("/admin/products")}>Cancel</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
