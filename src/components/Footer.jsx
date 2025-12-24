import { contactInfo } from '../data/contact'
import { useLanguage } from '../context/LanguageContext'
import { getTranslation } from '../data/translations'
import Logo from './Logo'

function Footer() {
  const { language } = useLanguage();
  
  return (
    <footer className="w-full bg-luxury-emerald py-6 sm:py-8 md:py-12 border-t border-luxury-gold">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-[127px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div>
            <div className="mb-3 sm:mb-4">
              <Logo linkTo="/" variant="dark" />
            </div>
            <p className="text-luxury-white opacity-90 text-sm sm:text-base">
              {getTranslation(language, "contact.tagline")}
            </p>
            <p className="text-luxury-white opacity-80 text-xs sm:text-sm mt-2">
              {getTranslation(language, "contact.description")}
            </p>
            <p className="text-luxury-white opacity-80 text-xs sm:text-sm mt-1">
              {getTranslation(language, "contact.subtitle")}
            </p>
          </div>
          <div>
            <h3 className="text-luxury-white text-lg sm:text-xl font-bold mb-3 sm:mb-4 uppercase tracking-wide">{getTranslation(language, "footer.contacts")}</h3>
            <p className="text-luxury-white opacity-90 mb-2 text-sm sm:text-base break-words">{getTranslation(language, "contact.address")}</p>
            <a href={`tel:${contactInfo.phone}`} className="text-luxury-white opacity-90 hover:text-luxury-gold transition-colors text-sm sm:text-base break-all">
              {contactInfo.phone}
            </a>
          </div>
          <div>
            <h3 className="text-luxury-white text-lg sm:text-xl font-bold mb-3 sm:mb-4 uppercase tracking-wide">{getTranslation(language, "footer.followUs")}</h3>
            <a
              href={contactInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-luxury-white opacity-90 hover:text-luxury-gold transition-colors text-sm sm:text-base"
            >
              Instagram
            </a>
          </div>
        </div>
        <div className="border-t border-luxury-gold border-opacity-30 pt-6 sm:pt-8 text-center">
          <p className="text-luxury-white opacity-80 text-xs sm:text-sm">
            &copy; {new Date().getFullYear()} PRESIDENTE TRADITIONAL BARBERSHOP. {getTranslation(language, "footer.allRightsReserved")}.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
