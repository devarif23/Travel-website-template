

const Footer = () => {
  return (
    <div className="footer bg-[#F3F3F3] ">
     
      <footer className="py-14 px-4  max-w-292.5 mx-auto">

          <div className="max-w-[1170px] mx-auto">

            {/* Logo */}
          <div className="flex justify-center mb-4">
            <a href="/" aria-label="Hero Travel Home">
              <img
                src="/src/assets/header.svg"
                alt="Hero Travel"
                className="w-[220px] h-auto"
              />
            </a>
          </div>

            {/* Description */}
            <p className="max-w-[600px] mx-auto text-center text-[16px] font-normal leading-[26px] text-[#5A5A5D]">
              Lorem ipsum dolor sit amet consectetur. Nulla sit viverra
              morbi vitae blandit orci potenti vulputate. Leo erat
              maecenas vitae elementum ultricies nullam.
            </p>

            {/* Social Icons */}
            <div className="flex items-center justify-center gap-7 mt-7 mb-9">

              {/* Twitter / X */}
              <a
                href="#"
                aria-label="Twitter"
                className="text-[#131318] hover:text-[#FF5400] transition-colors duration-300"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 13.8 4.8 22H1.6l7.3-8.4L1 2h6.5l4.4 7.5L18.9 2Zm-1.1 18h1.7L6.5 3.9H4.7L17.8 20Z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="#"
                aria-label="Facebook"
                className="text-[#131318] hover:text-[#FF5400] transition-colors duration-300"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="#"
                aria-label="Instagram"
                className="text-[#131318] hover:text-[#FF5400] transition-colors duration-300"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-none stroke-current"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* GitHub */}
              <a
                href="#"
                aria-label="GitHub"
                className="text-[#131318] hover:text-[#FF5400] transition-colors duration-300"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.8 2.1 3.3 1.5.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-3 0 0 .9-.3 3.1 1.1a10.8 10.8 0 0 1 5.6 0c2.1-1.4 3.1-1.1 3.1-1.1.6 1.6.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.2-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>

            </div>

            {/* Divider */}
            <div className="border-t border-[#D9D9D9]"></div>

            {/* Copyright */}
            <div className="text-center pt-7">
              <p className="text-[14px] font-normal text-[#5A5A5D]">
                2017, All Rights Reserved.
              </p>
            </div>

          </div>
        </footer>
    
    </div>
  )
}

export default Footer