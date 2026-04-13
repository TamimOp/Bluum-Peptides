const staticPages = {
  waiver: {
    title: 'Indemnity Waiver',
    content: [
      'By purchasing products from Bluum Peptides, you acknowledge and agree to the following:',
      'All products are sold strictly for laboratory research use only. They are not intended for human or animal consumption, nor for any therapeutic, diagnostic, or medicinal purposes.',
      'You assume full responsibility for the proper handling, storage, and use of all products purchased from Bluum Peptides.',
      'You agree to indemnify, defend, and hold harmless Bluum Peptides, its officers, directors, employees, and agents from and against any and all claims, damages, losses, liabilities, costs, and expenses arising from your purchase, possession, handling, or use of our products.',
      'You confirm that you are at least 21 years of age and are purchasing products for legitimate research purposes in compliance with all applicable federal, state, and local laws.',
      'This waiver shall be binding upon you, your heirs, executors, administrators, and assigns.',
    ],
  },
  'payment-policy': {
    title: 'Payment & Billing Policy',
    content: [
      'At Bluum Peptides, we use a secure payment link system to process all transactions.',
      'After you place an order on our website, you will receive a secure payment link via email. This link is generated through our payment processor and allows you to complete payment safely without entering card information directly on our site.',
      'We accept major credit cards (Visa, Mastercard, American Express, Discover) as well as other payment methods available through our payment processor.',
      'Payment links are valid for 24 hours after being sent. If your link expires, please contact us for a new one.',
      'All prices are listed in US Dollars (USD). Applicable taxes will be calculated at checkout based on your shipping address.',
      'For any billing questions or issues, please contact our support team at support@bluumpeptides.com.',
    ],
  },
}

const StaticPage = ({ type }) => {
  const page = staticPages[type]

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-bluum-text-secondary">Page not found.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bluum-bg">
      <section className="bg-bluum-bg-alt py-16 lg:py-20">
        <div className="max-w-[700px] mx-auto px-6 lg:px-10 text-center">
          <h1 className="text-heading-1 text-bluum-text">{page.title}</h1>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-[700px] mx-auto px-6 lg:px-10">
          <div className="space-y-4">
            {page.content.map((paragraph, i) => (
              <p key={i} className="text-sm text-bluum-text-secondary leading-relaxed">{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default StaticPage
