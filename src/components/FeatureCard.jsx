import React from 'react'

const FeatureCard = ({ 
  title, 
  description, 
  icon, 
  action, 
  onClick, 
  variant = 'imageLeft',
  delay = 0 
}) => {
  const isImageLeft = variant === 'imageLeft'

  return (
    <div 
      className="card hover:shadow-lg transition-all duration-300 cursor-pointer animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
      onClick={onClick}
    >
      <div className={`flex flex-col ${isImageLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center space-y-4 md:space-y-0 md:space-x-6`}>
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center">
            {icon}
          </div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-xl font-semibold text-primary mb-2">{title}</h3>
          <p className="text-gray-600 mb-4">{description}</p>
          <button className="btn-primary">
            {action}
          </button>
        </div>
      </div>
    </div>
  )
}

export default FeatureCard