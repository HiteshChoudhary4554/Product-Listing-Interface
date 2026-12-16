import { useState } from 'react'
import BannerProduct from './components/BannerProduct'
import ProductCard from './components/ProductCard'
import { useEffect } from 'react'
import { Link } from '@tanstack/react-router'

function App() {
  const [product, setProduct] = useState({})
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)

  function nextPage() {
    setPage((page) => page + 1)
  }

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      const response = await fetch(
        'https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomproducts/product/random',
      )
      const productData = await response.json()
      setProduct(productData.data)
      setLoading(false)
    }
    fetchData()
  }, [])

  useEffect(() => {
    async function fetchData(page) {
      setLoading(true)
      const response = await fetch(
        `https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomproducts?page=${page}&limit=${10 * page}&inc=category%2Cprice%2Cthumbnail%2Cimages%2Ctitle%2Cid&query=mens-watches`,
      )
      const productsData = await response.json()
      setProducts(productsData.data)
      setLoading(false)
    }
    fetchData(page)
  }, [page])

  return loading ? (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
      }}
    >
      <svg width="60" height="60" viewBox="0 0 50 50">
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="#e3e6f3"
          strokeWidth="5"
        />
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="#6a5be6"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="31.4 94.2"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 25 25"
            to="360 25 25"
            dur="0.9s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
    </div>
  ) : (
    <div>
      <div>
        <Link to="/product/$postId" params={{ postId: product.id }}>
          <BannerProduct product={product} />
        </Link>
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 20,
          justifyContent: 'center',
          padding: 20,
        }}
      >
        {products.data &&
          products.data.map((product) => (
            <span>
              <Link to="/product/$postId" params={{ postId: product.id }}>
                <ProductCard key={product.id} product={product} />
              </Link>
            </span>
          ))}
      </div>
      <button onClick={nextPage}>
        {' '}
        <b>next : {page + 1}</b>
      </button>
    </div>
  )
}

export default App
