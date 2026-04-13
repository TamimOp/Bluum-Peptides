import { useParams } from 'react-router-dom'

const policyContent = {
  privacy: {
    title: 'Privacy Policy',
    lastUpdated: 'January 1, 2024',
    sections: [
      { heading: 'Information We Collect', content: 'We collect information you provide directly to us, such as when you create an account, place an order, subscribe to our newsletter, or contact us for support. This may include your name, email address, postal address, phone number, and payment information.' },
      { heading: 'How We Use Your Information', content: 'We use the information we collect to process transactions, send you order confirmations and updates, respond to your comments and questions, send marketing communications (with your consent), and improve our website and services.' },
      { heading: 'Information Sharing', content: 'We do not sell, trade, or otherwise transfer your personal information to third parties. This does not include trusted third parties who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential.' },
      { heading: 'Data Security', content: 'We implement a variety of security measures to maintain the safety of your personal information. Your personal information is contained behind secured networks and is only accessible by a limited number of persons who have special access rights.' },
      { heading: 'Cookies', content: 'We use cookies to understand and save your preferences for future visits, keep track of advertisements, and compile aggregate data about site traffic and site interaction.' },
      { heading: 'Contact Us', content: 'If you have any questions about this Privacy Policy, please contact us at support@bluumpeptides.com.' },
    ],
  },
  terms: {
    title: 'Terms of Service',
    lastUpdated: 'January 1, 2024',
    sections: [
      { heading: 'Acceptance of Terms', content: 'By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use this site.' },
      { heading: 'Research Use Only', content: 'All products sold by Bluum Peptides are strictly intended for laboratory research use only. They are not approved for human or animal consumption, or for any form of therapeutic or diagnostic use. By purchasing from us, you confirm that you will use products solely for legitimate research purposes.' },
      { heading: 'Age Requirement', content: 'You must be at least 21 years of age to purchase from Bluum Peptides. By using this site, you represent that you are at least 21 years old.' },
      { heading: 'Product Descriptions', content: 'We attempt to be as accurate as possible with product descriptions. However, we do not warrant that product descriptions or other content is accurate, complete, reliable, current, or error-free.' },
      { heading: 'Limitation of Liability', content: 'Bluum Peptides shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use our products or services.' },
      { heading: 'Governing Law', content: 'These terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.' },
    ],
  },
  shipping: {
    title: 'Shipping Policy',
    lastUpdated: 'January 1, 2024',
    sections: [
      { heading: 'Processing Time', content: 'Orders are typically processed within 1-2 business days. Orders placed on weekends or holidays will be processed the next business day.' },
      { heading: 'Shipping Methods', content: 'We offer standard shipping (3-5 business days) and expedited shipping (1-2 business days). All orders include tracking information.' },
      { heading: 'Free Shipping', content: 'Free standard shipping is available on all orders over $150 within the continental United States.' },
      { heading: 'Shipping Restrictions', content: 'Currently, we only ship within the United States. We are unable to ship to P.O. boxes for expedited orders.' },
      { heading: 'Damaged or Lost Packages', content: 'If your package arrives damaged or is lost in transit, please contact us within 48 hours of the expected delivery date. We will work with the carrier to resolve the issue and may reship your order at no additional cost.' },
    ],
  },
  refunds: {
    title: 'Returns & Refunds',
    lastUpdated: 'January 1, 2024',
    sections: [
      { heading: 'Return Eligibility', content: 'Due to the nature of our products, we can only accept returns on unopened, sealed items within 30 days of purchase. Opened or used products cannot be returned.' },
      { heading: 'Return Process', content: 'To initiate a return, please contact our support team at support@bluumpeptides.com with your order number. We will provide you with a return authorization number and shipping instructions.' },
      { heading: 'Refund Processing', content: 'Once we receive and inspect your return, we will process your refund within 5-7 business days. Refunds will be issued to the original payment method.' },
      { heading: 'Damaged Products', content: 'If you receive a damaged product, please contact us within 48 hours with photos of the damage. We will arrange for a replacement or refund at no additional cost.' },
      { heading: 'Cancellations', content: 'Orders may be cancelled within 2 hours of being placed, provided they have not yet been shipped. Please contact us immediately if you need to cancel an order.' },
    ],
  },
}

const PolicyPage = () => {
  const { type } = useParams()
  const policy = policyContent[type]

  if (!policy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-bluum-text-secondary">Policy not found.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bluum-bg">
      <section className="bg-bluum-bg-alt py-16 lg:py-20">
        <div className="max-w-[700px] mx-auto px-6 lg:px-10 text-center">
          <h1 className="text-heading-1 text-bluum-text mb-2">{policy.title}</h1>
          <p className="text-xs text-bluum-text-muted">Last updated: {policy.lastUpdated}</p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-[700px] mx-auto px-6 lg:px-10">
          <div className="space-y-8">
            {policy.sections.map((section, i) => (
              <div key={i}>
                <h2 className="text-heading-3 text-bluum-text mb-3">{section.heading}</h2>
                <p className="text-sm text-bluum-text-secondary leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default PolicyPage
