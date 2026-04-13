const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-bluum-bg-alt py-20 lg:py-28">
        <div className="max-w-[800px] mx-auto px-6 lg:px-10 text-center">
          <h1 className="text-heading-1 text-bluum-text mb-5">About Bluum Peptides</h1>
          <p className="text-lg text-bluum-text-secondary leading-relaxed">
            We're a research supply company committed to providing the highest quality peptides and research compounds available.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[800px] mx-auto px-6 lg:px-10">
          <div className="space-y-12">
            <div>
              <h2 className="text-heading-3 text-bluum-text mb-4">Our Mission</h2>
              <p className="text-sm text-bluum-text-secondary leading-relaxed">
                At Bluum, our mission is simple: to provide researchers with the highest purity peptides and compounds, backed by transparent third-party testing and delivered with speed and reliability. We believe that research integrity starts with supply chain integrity.
              </p>
            </div>

            <div>
              <h2 className="text-heading-3 text-bluum-text mb-4">Quality Assurance</h2>
              <p className="text-sm text-bluum-text-secondary leading-relaxed mb-4">
                Every batch we sell undergoes rigorous third-party testing by independent laboratories including Janoshik Analytical and BioRegen. We publish full Certificates of Analysis (COAs) so you can verify identity, purity, and potency for yourself.
              </p>
              <p className="text-sm text-bluum-text-secondary leading-relaxed">
                No recycled PDFs. No mystery vials. Just verified, research-grade compounds.
              </p>
            </div>

            <div>
              <h2 className="text-heading-3 text-bluum-text mb-4">Fast & Reliable Shipping</h2>
              <p className="text-sm text-bluum-text-secondary leading-relaxed">
                All orders ship from our US-based facility. We offer free standard shipping on orders over $150, and most orders arrive within 3-5 business days. Every shipment includes tracking so you always know where your order is.
              </p>
            </div>

            <div>
              <h2 className="text-heading-3 text-bluum-text mb-4">Research Use Only</h2>
              <div className="bg-bluum-bg-alt rounded-bluum-lg p-6">
                <p className="text-sm text-bluum-text-secondary leading-relaxed">
                  All products sold by Bluum are strictly intended for laboratory research use only. They are not approved for human or animal consumption, or for any form of therapeutic or diagnostic use. We do not provide usage instructions, dosing guidelines, or any advice regarding the application of our products.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
