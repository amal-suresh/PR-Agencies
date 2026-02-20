export default function ServiceCard({ service }) {
  return (
    <div className="bg-white rounded-xl p-8 shadow-lg hover-lift border border-gray-100 text-center group">
      <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {service.icon}
      </div>
      <h3 className="text-2xl font-bold mb-3 text-brand-black">
        {service.title}
      </h3>
      <p className="text-gray-600 leading-relaxed">
        {service.description}
      </p>
      <div className="mt-6 pt-6 border-t border-gray-200">
        <a 
          href="/services" 
          className="text-brand-red font-semibold hover:underline inline-flex items-center"
        >
          Learn More
          <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  )
}