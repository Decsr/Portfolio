// src/components/ui/TabSwitcher.jsx
import { useState } from 'react';
import ProjectCard from '../dev/ProjectCard';
import PhotoGrid from '../photo/PhotoGrid';

export default function TabSwitcher({ projects, photos }) {
  // 'dev' là tab mặc định
  const [activeTab, setActiveTab] = useState('dev'); 

  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      {/* Thanh điều hướng Tab */}
      <div className="flex justify-center mb-12">
        <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-full inline-flex">
          <button
            onClick={() => setActiveTab('dev')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeTab === 'dev' 
               ? 'bg-white dark:bg-gray-600 shadow-sm text-blue-600 dark:text-blue-300' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Software Engineer
          </button>
          <button
            onClick={() => setActiveTab('photo')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeTab === 'photo' 
               ? 'bg-white dark:bg-gray-600 shadow-sm text-purple-600 dark:text-purple-300' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Photographer
          </button>
        </div>
      </div>

      {/* Nội dung Tab */}
      <div className="min-h-[500px]">
        {activeTab === 'dev'? (
          <ProjectCard projects={projects} />
        ) : (
          <PhotoGrid photos={photos} />
        )}
      </div>
    </div>
  );
}