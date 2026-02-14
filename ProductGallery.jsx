import React, { useState, useMemo } from 'react';
import { Card, CardContent } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const ProductGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const borderTiles = useMemo(() => [
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1739476670234-ddbb5efbbb38?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxkZWNvcmF0aXZlJTIwYm9yZGVyJTIwdGlsZXN8ZW58MHx8fHwxNzY5Njc1MTk3fDA&ixlib=rb-4.1.0&q=85&w=600',
    title: 'Classic Border',
    category: 'Classic'
  },
  {
    id: 13,
    image: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/m9jgt62k_Web-1.jpeg',
    title: 'Border Design Collection',
    category: 'Featured'
  },
  {
    id: 14,
    image: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/yft0bub8_Web-2.jpeg',
    title: 'Premium Border Series',
    category: 'Featured'
  },
  {
    id: 15,
    image: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/vtj82edj_Web-3.jpeg',
    title: 'Designer Border Tiles',
    category: 'Featured'
  },
  {
    id: 16,
    image: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/y31tyozm_Web-4.jpeg',
    title: 'Luxury Border Collection',
    category: 'Featured'
  },
  {
    id: 17,
    image: 'https://customer-assets.emergentagent.com/job_radheshyam-tiles/artifacts/e2spc1gy_Web-5.jpeg',
    title: 'Exclusive Border Range',
    category: 'Featured'
  }], []);


  const godPhotoTiles = useMemo(() => [], []);


  const GalleryGrid = ({ items }) =>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((item) =>
    <Card
      key={item.id}
      className="group overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer"
      onClick={() => setSelectedImage(item)}>

          <div className="relative h-72 overflow-hidden">
            <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
          width="600"
          height="400" />

            <div className="0">
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="">{item.title}</h3>
                <p className="text-sm text-gray-200">{item.category}</p>
              </div>
            </div>
          </div>
          <CardContent className="p-4">
            <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.category} Collection</p>
          </CardContent>
        </Card>
    )}
    </div>;


  return (
    <>
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
          <TabsTrigger value="all" className="text-base">All Designs</TabsTrigger>
          <TabsTrigger value="border" className="text-base">Border Tiles</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all">
          <GalleryGrid items={[...borderTiles, ...godPhotoTiles]} />
        </TabsContent>
        
        <TabsContent value="border">
          <GalleryGrid items={borderTiles} />
        </TabsContent>
      </Tabs>

      {/* Image Modal */}
      {selectedImage &&
      <div
        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
        onClick={() => setSelectedImage(null)}>

          <div className="relative max-w-4xl w-full">
            <button
            onClick={() => setSelectedImage(null)}
            className="absolute -top-12 right-0 text-white text-4xl hover:text-gray-300">

              ×
            </button>
            <img
            src={selectedImage.image}
            alt={selectedImage.title}
            className="w-full h-auto rounded-lg" />

            <div className="text-white text-center mt-4">
              <h3 className="text-2xl font-bold">{selectedImage.title}</h3>
              <p className="text-gray-300">{selectedImage.category} Collection</p>
            </div>
          </div>
        </div>
      }
    </>);

};

export default ProductGallery;