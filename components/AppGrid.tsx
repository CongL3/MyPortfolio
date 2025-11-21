import React, { useState } from 'react';
import { AppCategory, AppData } from '../types';
import { APPS } from '../constants';
import { Smartphone, ExternalLink } from 'lucide-react';

const AppCard: React.FC<{ app: AppData }> = ({ app }) => (
  <div className="group bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:-translate-y-1">
    <div className="flex items-start justify-between mb-4">
      <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md bg-gray-100 dark:bg-gray-700">
        {app.iconUrl ? (
           <img src={app.iconUrl} alt={app.name} className="w-full h-full object-cover" />
        ) : (
           <div className={`w-full h-full ${app.iconColor} flex items-center justify-center text-white`}>
             <Smartphone className="w-8 h-8" />
           </div>
        )}
      </div>
      <span className="px-3 py-1 rounded-full bg-gray-50 dark:bg-gray-700 text-xs font-medium text-gray-500 dark:text-gray-300 border border-gray-100 dark:border-gray-600">
        {app.category}
      </span>
    </div>
    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{app.name}</h3>
    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
      {app.description}
    </p>
    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50 dark:border-gray-700">
        <div className="flex items-center text-xs font-medium text-gray-400 dark:text-gray-500">
            {app.downloads && <span>{app.downloads} Downloads</span>}
        </div>
        <a href="#" className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 p-2 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
            <ExternalLink className="w-4 h-4" />
        </a>
    </div>
  </div>
);

const AppGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Filter apps based on category
  const filteredApps = selectedCategory === 'All' 
    ? APPS 
    : APPS.filter(app => app.category === selectedCategory);

  const categories = ['All', ...Object.values(AppCategory)];

  return (
    <section id="apps" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-black shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppGrid;