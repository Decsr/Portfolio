// src/components/dev/ProjectCard.jsx
import { ExternalLink } from 'lucide-react'; // Cài thêm: npm i lucide-react

export default function ProjectCard({ projects }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {projects.map((project, i) => (
        <div key={i} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-xl hover:shadow-lg transition-all">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{project.data.title}</h3>
            <span className="text-sm font-mono text-gray-500">{project.data.year}</span>
          </div>
          <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
            {project.data.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.data.techStack.map(tech => (
              <span key={tech} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-md font-medium">
                {tech}
              </span>
            ))}
          </div>
          <a 
            href={project.data.link} 
            target="_blank" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            Xem Project <ExternalLink size={14} className="ml-1" />
          </a>
        </div>
      ))}
    </div>
  );
}