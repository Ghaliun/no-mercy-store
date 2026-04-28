import { trpc } from "@/lib/trpc";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Plus, Trash2, Edit2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminProducts() {
  const { data: products, isLoading, refetch } = trpc.admin.products.useQuery();
  const createProductMutation = trpc.admin.createProduct.useMutation();
  const updateProductMutation = trpc.admin.updateProduct.useMutation();
  const deleteProductMutation = trpc.admin.deleteProduct.useMutation();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    category: "",
    image: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateProductMutation.mutateAsync({
          id: editingId,
          ...formData,
          price: Math.round(formData.price * 100),
        });
        toast.success("Product updated successfully");
        setEditingId(null);
      } else {
        await createProductMutation.mutateAsync({
          ...formData,
          price: Math.round(formData.price * 100),
        });
        toast.success("Product created successfully");
      }
      setFormData({ name: "", description: "", price: 0, category: "", image: "" });
      setShowForm(false);
      refetch();
    } catch (error) {
      toast.error(editingId ? "Failed to update product" : "Failed to create product");
    }
  };

  const handleEdit = (product: any) => {
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price / 100,
      category: product.category,
      image: product.image,
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProductMutation.mutateAsync({ id });
        toast.success("Product deleted successfully");
        refetch();
      } catch (error) {
        toast.error("Failed to delete product");
      }
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Products</h1>
            <p className="text-gray-400 mt-2">Manage your No Mercy Town products and services</p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-red-600 hover:bg-red-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        </div>

        {showForm && (
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Add New Product</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm text-gray-300">Product Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-300">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-300">Price ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                      className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-300">Category</label>
                    <input
                      type="text"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-300">Image URL</label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white"
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="bg-red-600 hover:bg-red-700">
                    Create Product
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="bg-slate-700 hover:bg-slate-600"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-4">
          {isLoading ? (
            <div className="text-center text-gray-400">Loading products...</div>
          ) : products && products.length > 0 ? (
            products.map((product) => (
              <Card key={product.id} className="bg-slate-900 border-slate-800">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                      <p className="text-gray-400 text-sm mt-1">{product.description}</p>
                      <div className="flex gap-4 mt-3 text-sm">
                        <span className="text-gray-300">
                          Category: <span className="text-red-500">{product.category}</span>
                        </span>
                        <span className="text-gray-300">
                          Price: <span className="text-green-500">${(product.price / 100).toFixed(2)}</span>
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleEdit(product)}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleDelete(product.id)}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center text-gray-400">No products found</div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
