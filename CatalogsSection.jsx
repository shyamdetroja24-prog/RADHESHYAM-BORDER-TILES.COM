import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Download, FileText, Sparkles } from 'lucide-react';

const CatalogsSection = () => {
  const catalogs = [
    {
      id: 1,
      title: 'RB Imported Border 2024',
      description: 'Latest collection of imported border designs with premium finishes',
      icon: <Sparkles className="w-8 h-8" />,
      color: 'from-blue-500 to-blue-600',
      url: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/s35ilczs_RB%20IMPORTED%20BORDER%202024.pdf'
    },
    {
      id: 2,
      title: 'Golden & Silver Border',
      description: 'Elegant golden and silver border tiles for luxury interiors',
      icon: <Sparkles className="w-8 h-8" />,
      color: 'from-yellow-500 to-yellow-600',
      url: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/ysre7r0g_GOLDEN%20SILVER%20BORDER.pdf'
    },
    {
      id: 3,
      title: 'Kitchen Highgloss Collection',
      description: 'High-gloss tiles perfect for modern kitchen walls and backsplash',
      icon: <Sparkles className="w-8 h-8" />,
      color: 'from-green-500 to-green-600',
      url: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/6i4lixma_Kitchen%20Highgloss.pdf'
    },
    {
      id: 4,
      title: '2X4 Crystal Poster',
      description: 'Crystal finish poster tiles with stunning visual appeal',
      icon: <Sparkles className="w-8 h-8" />,
      color: 'from-purple-500 to-purple-600',
      url: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/q83zfkcm_2X4%20CRYSTAL%20POSTER%3B%27.pdf'
    },
    {
      id: 5,
      title: 'Complete CMYK High Gloss Catalog',
      description: 'Comprehensive catalog featuring all high-gloss designs in one place',
      icon: <Sparkles className="w-8 h-8" />,
      color: 'from-red-500 to-red-600',
      url: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/ya4pooie_CMYK%3B%20HIGH%20GLOSS%20ALL%20IN%20ONE%20CATLOG.pdf'
    },
    {
      id: 6,
      title: '24x4 Digital Border',
      description: 'Digital printed border tiles with vibrant colors and modern designs',
      icon: <Sparkles className="w-8 h-8" />,
      color: 'from-cyan-500 to-cyan-600',
      url: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/n6m4jox3_24x4%20DIGITAL%20BODER.pdf'
    },
    {
      id: 7,
      title: 'Rangoli Collection',
      description: 'Beautiful rangoli-inspired decorative tiles for festive and traditional spaces',
      icon: <Sparkles className="w-8 h-8" />,
      color: 'from-pink-500 to-pink-600',
      url: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/6b026dtv_RANGOLI%20-230124.pdf'
    },
    {
      id: 8,
      title: 'MPZ Catalog',
      description: 'Complete MPZ collection with diverse patterns and premium quality tiles',
      icon: <Sparkles className="w-8 h-8" />,
      color: 'from-indigo-500 to-indigo-600',
      url: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/ojcev8at_MPZ%20CATLOG.pdf'
    }
  ];

  const handleDownload = (url, title) => {
    window.open(url, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Product Catalogs</h2>
        <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Download our complete product catalogs to explore our extensive range of decorative border tiles and designs
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
        {catalogs.map((catalog) => (
          <Card 
            key={catalog.id} 
            className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
          >
            <div className={`h-2 bg-gradient-to-r ${catalog.color}`}></div>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${catalog.color} text-white rounded-lg shadow-lg`}>
                  {catalog.icon}
                </div>
                <div className="bg-gray-100 p-2 rounded-lg">
                  <FileText className="w-6 h-6 text-gray-600" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{catalog.title}</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">{catalog.description}</p>
              
              <Button 
                onClick={() => handleDownload(catalog.url, catalog.title)}
                className="w-full bg-gray-900 hover:bg-gray-800 text-white group-hover:bg-blue-600 transition-colors"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Catalog
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-br from-blue-50 to-white border-2 border-blue-100 p-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Help Choosing?</h3>
          <p className="text-gray-600 mb-6">
            Our team is here to help you select the perfect tiles for your project. 
            Contact us for personalized recommendations and bulk order assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/919313703143" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                <Download className="w-5 h-5 mr-2" />
                WhatsApp Us
              </Button>
            </a>
            <a href="tel:9313703143">
              <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50">
                Call: +91 93137 03143
              </Button>
            </a>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CatalogsSection;
