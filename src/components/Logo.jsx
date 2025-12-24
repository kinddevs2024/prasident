import { Link } from 'react-router-dom'

function Logo({ className = '', linkTo = '/', onClick }) {
  const logoContent = (
    <div className={`flex flex-row items-center gap-2 sm:gap-3 md:gap-4 ${className}`}>
      <img 
        src="/logo.png" 
        alt="PRESIDENTE TRADITIONAL BARBERSHOP Icon"
        className="h-10 lg:p-3 p-0 sm:h-12 md:h-16 lg:h-20 xl:h-24 w-auto object-contain flex-shrink-0"
      />
      {/* <img 
        src="/text.png" 
        alt="PRESIDENTE TRADITIONAL BARBERSHOP"
        className="h-8 sm:h-10 md:h-12 lg:h-16 xl:h-20 w-auto object-contain flex-shrink-0"
      /> */}
    </div>
  )

  if (linkTo) {
    return (
      <Link 
        to={linkTo} 
        className="hover:opacity-80 transition-opacity"
        onClick={onClick}
        aria-label="PRESIDENTE TRADITIONAL BARBERSHOP Home"
      >
        {logoContent}
      </Link>
    )
  }

  return logoContent
}

export default Logo
