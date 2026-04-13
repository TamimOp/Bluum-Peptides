// Shopify Storefront API client
// Replace SHOPIFY_DOMAIN and STOREFRONT_TOKEN with your actual values

const SHOPIFY_DOMAIN = import.meta.env.VITE_SHOPIFY_DOMAIN || 'your-store.myshopify.com'
const STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN || 'your-storefront-access-token'
const API_VERSION = '2024-01'

const STOREFRONT_API_URL = `https://${SHOPIFY_DOMAIN}/api/${API_VERSION}/graphql.json`

export async function shopifyFetch({ query, variables = {} }) {
  try {
    const response = await fetch(STOREFRONT_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    })

    const json = await response.json()
    if (json.errors) {
      console.error('Shopify API errors:', json.errors)
      throw new Error(json.errors[0].message)
    }
    return json.data
  } catch (error) {
    console.error('Shopify fetch error:', error)
    throw error
  }
}

export default shopifyFetch
