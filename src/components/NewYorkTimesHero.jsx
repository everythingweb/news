import React from 'react';
import zuck from '../assets/zuck.png'
import image1 from '../assets/image1.jpg'
import image2 from '../assets/image2.jpg'
import image3 from '../assets/image3.jpg'
import image4 from '../assets/update10.webp'
import image5 from '../assets/update11.webp'
import image6 from '../assets/update12.jpg'

const NewYorkTimesHero = () => {
  return (
    <div className="font-serif antialiased bg-gray-50 pb-8">
      {/* Header - The New York Times Logo */}
      <header className="py-6 border-b border-gray-300">
        <div className="container mx-auto px-4 flex justify-center">
          {/* This would ideally be an SVG logo */}
          <h1 className="text-5xl font-bold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
            The New York Times
          </h1>
        </div>
      </header>

      {/* Main Hero Content */}
      <div className="container mx-auto px-4 mt-8 flex flex-col lg:flex-row gap-8">

{/* Left Column - Main Article */}
<div className="lg:w-2/3 pr-8 border-r border-gray-200">
  {/* KEY CHANGE: Added h-full and removed items-start 
    to make the flex container fill the space and stretch children
  */}
  <div className="flex flex-col md:flex-row h-full md:space-x-8">
    
    {/* Text Div */}
    <div className="md:w-1/2 flex-shrink-0 flex flex-col justify-between">
      <div>
        <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-4 text-gray-900">
          Mark Zuckerberg: Cuba "something that we might consider"
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Facebook Chief Executive Mark Zuckerberg visits the Summit of the Americas and is mum about plans to spread social network into changing Cuba. Rough Cut (no reporter narration)
        </p>
      </div>
      
      {/* Footer/Meta Section at the bottom of the text column */}
      <div>
        <p className="text-sm text-gray-600 mb-2">ELLEN BARRY <span className="ml-2">12 APR 2015</span></p>
        {/* Blue Bar */}
        <div className="w-full h-8 bg-white-600 mt-6"></div>
      </div>
    </div>
    
    {/* Image Div */}
    <div className="md:w-1/2 mt-6 md:mt-0">
      {/* KEY CHANGE: Added h-full to the image container.
        Added h-full and object-cover to the image element itself 
        to make it stretch vertically and cover the space without distortion.
      */}
      <img
        src={zuck} // Placeholder image
        alt="Mark Zuckerberg"
        className="w-full h-full object-cover" 
      />
    </div>
  </div>
</div>

        {/* Right Column - Top News & Social Links */}
        <div className="lg:w-1/3 pl-8">
          {/* Follow Us Section */}
          <div className="mb-8">
            <p className="text-sm text-gray-500 mb-2">Follow as:</p>
            <div className="flex space-x-3 text-gray-700">
              <a href="#" className="hover:text-blue-500 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.23 6.041c-.781.347-1.62.58-2.5.688.902-.54 1.59-1.399 1.91-2.418-.846.505-1.789.879-2.798 1.082-.796-.848-1.936-1.378-3.193-1.378-2.412 0-4.372 1.96-4.372 4.372 0 .343.04.678.118 1.002-3.638-.183-6.864-1.923-9.025-4.568-.378.647-.597 1.399-.597 2.197 0 1.517.773 2.857 1.947 3.647-.718-.023-1.395-.22-1.986-.547v.05c0 2.115 1.503 3.876 3.497 4.28-.367.1-.754.156-1.154.156-.282 0-.555-.027-.821-.077.556 1.731 2.169 2.992 4.088 3.026-1.493 1.171-3.374 1.874-5.416 1.874-.352 0-.698-.021-1.039-.063C2.396 20.373 4.674 21 7.155 21c8.583 0 13.271-7.106 13.271-13.271 0-.203-.005-.406-.014-.607.915-.662 1.706-1.488 2.338-2.43z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-blue-700 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.908c0-.817.096-1.292 1.127-1.292h2.873v-5h-3.847c-4.012 0-4.153 3.236-4.153 4.901v2.099z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-blue-800 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.395-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-red-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.497.24-4.335 2.404-4.385 10.384.05 7.98 1.137 10.144 4.385 10.385 3.601.246 11.626.246 15.23 0 3.497-.241 4.335-2.404 4.385-10.385-.05-7.979-1.137-10.144-4.385-10.384zm-7.615 10.171v-6.355l6.728 3.298-6.728 3.057z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Top News Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 border-b border-gray-300 pb-2">TOP NEWS</h3>
            <div className="space-y-6">
              {/* Top News Item 1 */}
              <div className="flex items-center space-x-4">
                <img
                  src={image1} // Placeholder
                  alt="News Image"
                  className="w-20 h-20 object-cover flex-shrink-0"
                />
                <div>
                  <h4 className="font-semibold text-gray-800 text-base leading-snug">The Man Who Blew the Whistle on Halliburton</h4>
                  <p className="text-xs text-gray-600">ELLEN BARRY <span className="ml-2">12 APR 2015</span></p>
                </div>
              </div>
              {/* Top News Item 2 */}
              <div className="flex items-center space-x-4">
                <img
                  src={image2} // Placeholder
                  alt="News Image"
                  className="w-20 h-20 object-cover flex-shrink-0"
                />
                <div>
                  <h4 className="font-semibold text-gray-800 text-base leading-snug">Republican Field Woos Evangelical Christians in Iowa</h4>
                  <p className="text-xs text-gray-600">SHERYL GAY STOLBERG <span className="ml-2">12 APR 2015</span></p>
                </div>
              </div>
              {/* Top News Item 3 */}
              <div className="flex items-center space-x-4">
                <img
                  src={image3} // Placeholder
                  alt="News Image"
                  className="w-20 h-20 object-cover flex-shrink-0"
                />
                <div>
                  <h4 className="font-semibold text-gray-800 text-base leading-snug">'Google Search Adventurer' Dies on Mt. Everest</h4>
                  <p className="text-xs text-gray-600">CONOR DOUGHERTY <span className="ml-2">12 APR 2015</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* "Right Now" Section - Placeholder for bottom content */}
      <div className="container mx-auto px-4 mt-12">
        <h3 className="text-2xl font-bold mb-4 border-b border-gray-300 pb-2">RIGHT NOW</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Example card */}
          <div className="bg-white rounded-lg overflow-hidden">
            <img src={image4} alt="Article 1" className="w-full h-48 object-cover"/>
            <div className="p-4">
              <h4 className="font-semibold text-lg text-gray-800">Article Title 1</h4>
              <p className="text-sm text-gray-600 mt-2">Short description of article 1...</p>
            </div>
          </div>
          <div className="bg-white rounded-lg overflow-hidden">
            <img src={image5} alt="Article 2" className="w-full h-48 object-cover"/>
            <div className="p-4">
              <h4 className="font-semibold text-lg text-gray-800">Article Title 2</h4>
              <p className="text-sm text-gray-600 mt-2">Short description of article 2...</p>
            </div>
          </div>
          <div className="bg-white rounded-lg overflow-hidden">
            <img src={image6} alt="Article 3" className="w-full h-48 object-cover"/>
            <div className="p-4">
              <h4 className="font-semibold text-lg text-gray-800">Article Title 3</h4>
              <p className="text-sm text-gray-600 mt-2">Short description of article 3...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewYorkTimesHero;