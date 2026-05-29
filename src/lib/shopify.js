const SHOPIFY_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN
const SHOPIFY_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN
const ENDPOINT = `https://${SHOPIFY_DOMAIN}/api/2024-01/graphql.json`

const cache = new Map()
const CACHE_TTL = 5 * 60 * 1000

async function shopifyFetch({ query, variables = {} }, useCache = false) {
  const cacheKey = JSON.stringify({ query, variables })

  if (useCache && cache.has(cacheKey)) {
    const { data, ts } = cache.get(cacheKey)
    if (Date.now() - ts < CACHE_TTL) return data
  }

  let attempts = 3
  let lastError

  while (attempts > 0) {
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': SHOPIFY_TOKEN,
        },
        body: JSON.stringify({ query, variables }),
      })

      if (!res.ok) throw new Error(`HTTP ${res.status}`)

      const json = await res.json()

      if (json.errors) {
        console.error('[Shopify]', json.errors)
        throw new Error(json.errors[0]?.message || 'GraphQL error')
      }

      if (useCache) cache.set(cacheKey, { data: json.data, ts: Date.now() })
      return json.data
    } catch (err) {
      lastError = err
      attempts--
      if (attempts > 0) await new Promise(r => setTimeout(r, 800 * (3 - attempts + 1)))
    }
  }

  throw lastError
}

const PRODUCT_CARD_FRAGMENT = `
  fragment ProductCard on Product {
    id
    title
    handle
    description
    tags
    priceRange {
      minVariantPrice { amount currencyCode }
    }
    images(first: 2) {
      edges { node { url altText width height } }
    }
    variants(first: 1) {
      edges { node { id availableForSale price { amount currencyCode } } }
    }
  }
`

const CART_FIELDS_FRAGMENT = `
  fragment CartFields on Cart {
    id
    checkoutUrl
    lines(first: 50) {
      edges {
        node {
          id
          quantity
          merchandise {
            ... on ProductVariant {
              id
              title
              price { amount currencyCode }
              compareAtPrice { amount currencyCode }
              selectedOptions { name value }
              image { url altText }
              product {
                id
                title
                handle
                images(first: 1) { edges { node { url altText } } }
              }
            }
          }
        }
      }
    }
    cost {
      subtotalAmount { amount currencyCode }
      totalAmount { amount currencyCode }
    }
  }
`

function normalizeProduct(node) {
  const firstVariant = node.variants?.edges?.[0]?.node
  return {
    id: node.id,
    title: node.title,
    handle: node.handle,
    description: node.description || '',
    tags: node.tags || [],
    price: parseFloat(node.priceRange?.minVariantPrice?.amount || 0),
    currency: node.priceRange?.minVariantPrice?.currencyCode || 'INR',
    images: node.images?.edges?.map(e => ({ url: e.node.url, altText: e.node.altText || node.title })) || [],
    image: node.images?.edges?.[0]?.node || null,
    variantId: firstVariant?.id || null,
    available: firstVariant?.availableForSale ?? true,
  }
}

function normalizeCart(cart) {
  if (!cart) return null
  return {
    id: cart.id,
    checkoutUrl: cart.checkoutUrl,
    lines: cart.lines.edges.map(e => {
      const m = e.node.merchandise
      return {
        id: e.node.id,
        quantity: e.node.quantity,
        variantId: m.id,
        variantTitle: m.title,
        price: parseFloat(m.price.amount),
        compareAtPrice: m.compareAtPrice ? parseFloat(m.compareAtPrice.amount) : null,
        selectedOptions: m.selectedOptions || [],
        variantImage: m.image,
        productId: m.product.id,
        productTitle: m.product.title,
        productHandle: m.product.handle,
        productImage: m.product.images.edges[0]?.node || null,
      }
    }),
    subtotal: parseFloat(cart.cost.subtotalAmount.amount),
    total: parseFloat(cart.cost.totalAmount.amount),
    currency: cart.cost.totalAmount.currencyCode,
  }
}

export async function getCollectionProducts(handle, limit = 12, after = null) {
  const data = await shopifyFetch({
    query: `
      ${PRODUCT_CARD_FRAGMENT}
      query CollectionProducts($handle: String!, $first: Int!, $after: String) {
        collection(handle: $handle) {
          id title handle description
          image { url altText }
          products(first: $first, after: $after) {
            pageInfo { hasNextPage endCursor }
            edges { node { ...ProductCard } }
          }
        }
      }
    `,
    variables: { handle, first: limit, after },
  })

  if (!data?.collection) return null

  return {
    collection: {
      id: data.collection.id,
      title: data.collection.title,
      handle: data.collection.handle,
      description: data.collection.description,
      image: data.collection.image,
    },
    products: data.collection.products.edges.map(e => normalizeProduct(e.node)),
    pageInfo: data.collection.products.pageInfo,
  }
}

export async function getProductByHandle(handle) {
  const data = await shopifyFetch({
    query: `
      query GetProduct($handle: String!) {
        product(handle: $handle) {
          id title handle description descriptionHtml tags
          priceRange {
            minVariantPrice { amount currencyCode }
            maxVariantPrice { amount currencyCode }
          }
          images(first: 10) { edges { node { url altText width height } } }
          options { id name values }
          variants(first: 100) {
            edges {
              node {
                id title availableForSale quantityAvailable
                selectedOptions { name value }
                price { amount currencyCode }
                compareAtPrice { amount currencyCode }
                image { url altText }
              }
            }
          }
          collections(first: 1) { edges { node { handle title } } }
        }
      }
    `,
    variables: { handle },
  })

  if (!data?.product) return null
  const p = data.product

  return {
    id: p.id,
    title: p.title,
    handle: p.handle,
    description: p.description,
    descriptionHtml: p.descriptionHtml,
    tags: p.tags || [],
    price: parseFloat(p.priceRange.minVariantPrice.amount),
    maxPrice: parseFloat(p.priceRange.maxVariantPrice.amount),
    currency: p.priceRange.minVariantPrice.currencyCode,
    images: p.images.edges.map(e => ({ url: e.node.url, altText: e.node.altText || p.title })),
    options: p.options,
    variants: p.variants.edges.map(e => ({
      id: e.node.id,
      title: e.node.title,
      availableForSale: e.node.availableForSale,
      quantityAvailable: e.node.quantityAvailable,
      selectedOptions: e.node.selectedOptions,
      price: parseFloat(e.node.price.amount),
      compareAtPrice: e.node.compareAtPrice ? parseFloat(e.node.compareAtPrice.amount) : null,
      image: e.node.image,
    })),
    collection: p.collections.edges[0]?.node || null,
  }
}

export async function searchProducts(query, limit = 10) {
  const data = await shopifyFetch({
    query: `
      ${PRODUCT_CARD_FRAGMENT}
      query SearchProducts($query: String!, $first: Int!) {
        search(query: $query, first: $first, types: PRODUCT) {
          totalCount
          edges { node { ... on Product { ...ProductCard } } }
        }
      }
    `,
    variables: { query, first: limit },
  })

  return {
    totalCount: data?.search?.totalCount || 0,
    products: data?.search?.edges?.map(e => normalizeProduct(e.node)) || [],
  }
}

export async function getAllCollections() {
  const data = await shopifyFetch({
    query: `
      query GetAllCollections {
        collections(first: 50) {
          edges {
            node {
              id title handle description
              image { url altText }
            }
          }
        }
      }
    `,
  }, true)

  return data?.collections?.edges?.map(e => ({
    id: e.node.id,
    title: e.node.title,
    handle: e.node.handle,
    description: e.node.description,
    image: e.node.image,
  })) || []
}

export async function getBestSellers(limit = 12) {
  const data = await shopifyFetch({
    query: `
      ${PRODUCT_CARD_FRAGMENT}
      query BestSellers($first: Int!) {
        products(first: $first, sortKey: BEST_SELLING) {
          edges { node { ...ProductCard } }
        }
      }
    `,
    variables: { first: limit },
  })

  return data?.products?.edges?.map(e => normalizeProduct(e.node)) || []
}

export async function getProductsByTag(tag, limit = 8) {
  const data = await shopifyFetch({
    query: `
      ${PRODUCT_CARD_FRAGMENT}
      query ProductsByTag($first: Int!, $query: String!) {
        products(first: $first, query: $query) {
          edges { node { ...ProductCard } }
        }
      }
    `,
    variables: { first: limit, query: `tag:${tag}` },
  })

  return data?.products?.edges?.map(e => normalizeProduct(e.node)) || []
}

export async function createCart() {
  const data = await shopifyFetch({
    query: `
      ${CART_FIELDS_FRAGMENT}
      mutation CartCreate {
        cartCreate {
          cart { ...CartFields }
          userErrors { field message }
        }
      }
    `,
  })

  const errors = data?.cartCreate?.userErrors
  if (errors?.length) throw new Error(errors[0].message)

  const cart = data?.cartCreate?.cart
  if (cart) localStorage.setItem('fg_cart_id', cart.id)
  return normalizeCart(cart)
}

export async function addToCart(cartId, variantId, quantity = 1) {
  const data = await shopifyFetch({
    query: `
      ${CART_FIELDS_FRAGMENT}
      mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) {
          cart { ...CartFields }
          userErrors { field message }
        }
      }
    `,
    variables: { cartId, lines: [{ merchandiseId: variantId, quantity }] },
  })

  const errors = data?.cartLinesAdd?.userErrors
  if (errors?.length) throw new Error(errors[0].message)
  return normalizeCart(data?.cartLinesAdd?.cart)
}

export async function removeFromCart(cartId, lineId) {
  const data = await shopifyFetch({
    query: `
      ${CART_FIELDS_FRAGMENT}
      mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
        cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
          cart { ...CartFields }
          userErrors { field message }
        }
      }
    `,
    variables: { cartId, lineIds: [lineId] },
  })

  const errors = data?.cartLinesRemove?.userErrors
  if (errors?.length) throw new Error(errors[0].message)
  return normalizeCart(data?.cartLinesRemove?.cart)
}

export async function updateCartLine(cartId, lineId, quantity) {
  const data = await shopifyFetch({
    query: `
      ${CART_FIELDS_FRAGMENT}
      mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
        cartLinesUpdate(cartId: $cartId, lines: $lines) {
          cart { ...CartFields }
          userErrors { field message }
        }
      }
    `,
    variables: { cartId, lines: [{ id: lineId, quantity }] },
  })

  const errors = data?.cartLinesUpdate?.userErrors
  if (errors?.length) throw new Error(errors[0].message)
  return normalizeCart(data?.cartLinesUpdate?.cart)
}

export async function getCart(cartId) {
  const data = await shopifyFetch({
    query: `
      ${CART_FIELDS_FRAGMENT}
      query GetCart($cartId: ID!) {
        cart(id: $cartId) { ...CartFields }
      }
    `,
    variables: { cartId },
  })

  return normalizeCart(data?.cart)
}

export async function getCheckoutUrl(cartId) {
  const cart = await getCart(cartId)
  return cart?.checkoutUrl || null
}
