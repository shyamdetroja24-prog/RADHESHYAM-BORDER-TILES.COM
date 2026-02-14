import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Upload, CheckCircle, Users, Palette, Factory } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const CustomOrderSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    quantity: '',
    description: '',
    designFile: null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await axios.post(`${BACKEND_URL}/api/custom-order`, {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        quantity: formData.quantity,
        description: formData.description
      });
      toast.success(response.data.message);
      setFormData({
        name: '',
        phone: '',
        email: '',
        quantity: '',
        description: '',
        designFile: null
      });
    } catch (error) {
      console.error('Error submitting order:', error);
      toast.error('Failed to submit order. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const features = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Your Design, Our Expertise',
      desc: 'Send us your custom designs and we manufacture exactly as per your specifications'
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: 'Bulk Manufacturing',
      desc: 'Large-scale production capabilities for builders, dealers, and contractors'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Ideal For',
      desc: 'Builders, Interior Designers, Dealers, Temples, and Large Projects'
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Quality Assurance',
      desc: 'Premium finish and durability guaranteed on all custom orders'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Custom Bulk Orders</h2>
        <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Bring your unique tile designs to life. We manufacture custom orders for bulk quantities 
          tailored to your exact requirements.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {features.map((feature, idx) => (
          <Card key={idx} className="text-center p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
              {feature.icon}
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
            <p className="text-gray-600 text-sm">{feature.desc}</p>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <Card className="p-8 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">How Custom Orders Work</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Share Your Design</h4>
                  <p className="text-gray-600 text-sm">Send us your tile design ideas, patterns, or reference images</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Quantity & Specifications</h4>
                  <p className="text-gray-600 text-sm">Specify your bulk order quantity and technical requirements</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Quotation & Sample</h4>
                  <p className="text-gray-600 text-sm">We provide detailed quotation and sample for approval</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Manufacturing & Delivery</h4>
                  <p className="text-gray-600 text-sm">We manufacture your order and ensure timely delivery</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-50 to-white border-2 border-green-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Perfect For:</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-gray-700">Residential & Commercial Builders</span>
              </li>
              <li className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-gray-700">Interior Designers & Architects</span>
              </li>
              <li className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-gray-700">Tile Dealers & Distributors</span>
              </li>
              <li className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-gray-700">Temples & Religious Institutions</span>
              </li>
              <li className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-gray-700">Large Scale Projects</span>
              </li>
            </ul>
          </Card>
        </div>

        <Card className="p-8 shadow-xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Request Custom Quote</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="quantity">Required Quantity (in pieces) *</Label>
              <Input
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="e.g., 10000 pieces"
                required
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="description">Design Description & Requirements *</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your design requirements, patterns, colors, size specifications, etc."
                rows={4}
                required
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="designFile">Upload Design Reference (Optional)</Label>
              <div className="mt-1 flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-10 h-10 mb-3 text-gray-400" />
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">PNG, JPG, PDF (MAX. 10MB)</p>
                  </div>
                  <input
                    id="designFile"
                    name="designFile"
                    type="file"
                    className="hidden"
                    accept=".png,.jpg,.jpeg,.pdf"
                  />
                </label>
              </div>
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg disabled:opacity-50">
              {isSubmitting ? 'Submitting...' : 'Submit Custom Order Inquiry'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default CustomOrderSection;
