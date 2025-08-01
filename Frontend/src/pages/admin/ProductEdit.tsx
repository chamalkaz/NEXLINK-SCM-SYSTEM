import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { adminProductService } from '@/service/adminService';
import { productService } from '@/service/productService';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import AdminLayout from '@/components/layouts/AdminLayout';

const categories = [
  "Processors",
  "Motherboards",
  "Graphics Cards",
  "Memory",
  "Storage",
  "Cases",
  "Power Supplies"
];

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '',
    brand: '',
    category: '',
    subcategory: '',
    countInStock: '',
    description: '',
    featured: false
  });

  // For specs (dynamic fields)
  const [specs, setSpecs] = useState([{ key: '', value: '' }]);
  // For compatibility (dynamic array)
  const [compatibility, setCompatibility] = useState(['']);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const product = await productService.getProductById(id);

      // Set form data from product
      setFormData({
        name: product.name,
        price: product.price.toString(),
        image: product.image,
        brand: product.brand,
        category: product.category,
        subcategory: product.subcategory || '',
        countInStock: product.countInStock.toString(),
        description: product.description,
        featured: product.featured || false
      });

      // Handle specs
      if (product.specs && Object.keys(product.specs).length > 0) {
        const specArray = Object.entries(product.specs).map(([key, value]) => ({
          key,
          value: value.toString()
        }));
        setSpecs(specArray);
      }

      // Handle compatibility
      if (product.compatibility && product.compatibility.length > 0) {
        setCompatibility(product.compatibility);
      }

      setError(null);
    } catch (err) {
      console.error('Error fetching product:', err);
      setError('Failed to load product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSwitchChange = (checked) => {
    setFormData({
      ...formData,
      featured: checked
    });
  };

  const handleSelectChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSpecChange = (index, field, value) => {
    const newSpecs = [...specs];
    newSpecs[index] = { ...newSpecs[index], [field]: value };
    setSpecs(newSpecs);
  };

  const addSpecField = () => {
    setSpecs([...specs, { key: '', value: '' }]);
  };

  const removeSpecField = (index) => {
    if (specs.length === 1) return;
    const newSpecs = specs.filter((_, i) => i !== index);
    setSpecs(newSpecs);
  };

  const handleCompatibilityChange = (index, value) => {
    const newCompatibility = [...compatibility];
    newCompatibility[index] = value;
    setCompatibility(newCompatibility);
  };

  const addCompatibilityField = () => {
    setCompatibility([...compatibility, '']);
  };

  const removeCompatibilityField = (index) => {
    if (compatibility.length === 1) return;
    const newCompatibility = compatibility.filter((_, i) => i !== index);
    setCompatibility(newCompatibility);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      // Convert price and count to numbers
      const productData = {
        ...formData,
        price: Number(formData.price),
        countInStock: Number(formData.countInStock),
        // Convert specs array to object
        specs: specs.reduce((acc, spec) => {
          if (spec.key && spec.value) {
            acc[spec.key] = spec.value;
          }
          return acc;
        }, {}),
        // Filter empty compatibility values
        compatibility: compatibility.filter(c => c.trim() !== '')
      };

      await adminProductService.updateProduct(id, productData);

      toast({
        title: "Success",
        description: "Product updated successfully"
      });

      navigate('/admin/products');
    } catch (err) {
      console.error('Error updating product:', err);

      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update product. Please try again."
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-tech-blue"></div>
      </div>
    );
  }

  // if (error) {
  //   return (
  //     <div className="p-6">
  //       <Alert variant="destructive" className="mb-4">
  //         <AlertDescription>{error}</AlertDescription>
  //       </Alert>
  //       <Button onClick={() => navigate('/admin/products')}>Back to Products</Button>
  //     </div>
  //   );
  // }

  return (
    <AdminLayout>

      <div className="p-6">
        <div className="flex items-center mb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/admin/products')}
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" /> Back
          </Button>
          <h1 className="text-2xl font-bold text-tech-blue">Edit Product</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Basic Info */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Product Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter product name"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (LKR)</Label>
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="Enter price"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="countInStock">Stock Quantity</Label>
                    <Input
                      id="countInStock"
                      name="countInStock"
                      type="number"
                      value={formData.countInStock}
                      onChange={handleInputChange}
                      placeholder="Enter stock quantity"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="brand">Brand</Label>
                    <Input
                      id="brand"
                      name="brand"
                      value={formData.brand}
                      onChange={handleInputChange}
                      placeholder="Enter brand name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => handleSelectChange('category', value)}
                      required
                    >
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subcategory">Subcategory</Label>
                  <Input
                    id="subcategory"
                    name="subcategory"
                    value={formData.subcategory}
                    onChange={handleInputChange}
                    placeholder="Enter subcategory"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">Image URL</Label>
                  <Input
                    id="image"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="Enter image URL"
                    required
                  />
                  {formData.image && (
                    <div className="mt-2">
                      <p className="text-sm text-muted-foreground mb-1">Preview:</p>
                      <img
                        src={formData.image}
                        alt="Product preview"
                        className="w-32 h-32 object-cover rounded-md border"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Enter product description"
                    required
                    rows={5}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={handleSwitchChange}
                  />
                  <Label htmlFor="featured">Featured Product</Label>
                </div>
              </CardContent>
            </Card>

            {/* Specs and Compatibility */}
            <div className="space-y-6">
              {/* Specifications */}
              <Card>
                <CardHeader>
                  <CardTitle>Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  {specs.map((spec, index) => (
                    <div key={index} className="grid grid-cols-5 gap-2 mb-3">
                      <Input
                        className="col-span-2"
                        placeholder="Spec name"
                        value={spec.key}
                        onChange={(e) => handleSpecChange(index, 'key', e.target.value)}
                      />
                      <Input
                        className="col-span-2"
                        placeholder="Value"
                        value={spec.value}
                        onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeSpecField(index)}
                        disabled={specs.length === 1}
                        className="ml-2"
                      >
                        &times;
                      </Button>
                    </div>
                  ))}

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addSpecField}
                    className="mt-2"
                  >
                    Add Spec
                  </Button>
                </CardContent>
              </Card>

              {/* Compatibility */}
              <Card>
                <CardHeader>
                  <CardTitle>Compatibility</CardTitle>
                </CardHeader>
                <CardContent>
                  {compatibility.map((item, index) => (
                    <div key={index} className="flex items-center mb-3">
                      <Input
                        placeholder="Compatible with..."
                        value={item}
                        onChange={(e) => handleCompatibilityChange(index, e.target.value)}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeCompatibilityField(index)}
                        disabled={compatibility.length === 1}
                        className="ml-2"
                      >
                        &times;
                      </Button>
                    </div>
                  ))}

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addCompatibilityField}
                    className="mt-2"
                  >
                    Add Compatibility
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-6 flex justify-end">
            <Button
              type="button"
              variant="outline"
              className="mr-2"
              onClick={() => navigate('/admin/products')}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-tech-blue hover:bg-tech-navy"
              disabled={saving}
            >
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : 'Save Changes'}
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>

  );
};

export default ProductEdit;