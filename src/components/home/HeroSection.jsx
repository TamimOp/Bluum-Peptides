import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <section className="relative bg-bluum-bg-alt overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-36">
        <div className="max-w-[850px]">
          <h1 className="text-hero text-bluum-text mb-6">
            Research-Grade{' '}
            <br />
            Peptides,{' '}
            <span className="italic font-normal text-bluum-text-secondary">delivered</span>
          </h1>
          <p className="text-lg text-bluum-text-secondary max-w-[520px] mb-10 leading-relaxed">
            Lab-verified purity on every batch. Third-party tested by independent laboratories. Fast shipping across the USA.
          </p>
          <Link
            to="/shop"
            className="inline-block px-10 py-4 rounded-bluum bg-bluum-text text-white font-medium text-[15px] hover:bg-bluum-accent-hover transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            Shop Peptides
          </Link>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[40%] h-[80%] bg-gradient-to-l from-bluum-bg-card/50 to-transparent rounded-l-[80px] hidden lg:block" />
    </section>
  )
}

export default HeroSection
