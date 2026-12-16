import { useState, useEffect } from 'react'
import { useParams } from '@tanstack/react-router'

function Product() {
  console.log('Hello route is ready')
  const { Id } = useParams({
    from: '/product/$Id',
  })
  const [product, setProduct] = useState({})
  const [activeImg, setActiveImg] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      const response = await fetch(
        `https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomproducts/${Id}`,
      )
      const productData = await response.json()
      setProduct(productData.data)
      console.log(productData.data)
      setActiveImg(productData.data.images)
      setLoading(false)
    }
    fetchData()
  }, [])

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
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
        background: 'linear-gradient(180deg, #f6f7fc, #eceffa)',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1040,
          padding: 48,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 56,
          background: '#fff',
          borderRadius: 28,
          boxShadow: '0 24px 60px rgba(30,40,90,0.14)',
          fontFamily: 'Segoe UI, Roboto, Arial, sans-serif',
          boxSizing: 'border-box',
        }}
      >
        {/* Left: images */}
        <div style={{ flex: '1 1 380px', minWidth: 0 }}>
          <div
            style={{
              height: 420,
              background: '#f3f4f9',
              borderRadius: 22,
              overflow: 'hidden',
            }}
          >
            <img
              src={activeImg}
              alt={product.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              gap: 14,
              marginTop: 20,
              flexWrap: 'wrap',
            }}
          >
            {product?.images?.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${product.title} ${i + 1}`}
                onClick={() => setActiveImg(img)}
                style={{
                  width: 76,
                  height: 76,
                  objectFit: 'cover',
                  borderRadius: 14,
                  cursor: 'pointer',
                  background: '#f3f4f9',
                  border:
                    activeImg === img
                      ? '2px solid #6a5be6'
                      : '2px solid #eef0f6',
                }}
              />
            ))}
          </div>
        </div>

        {/* Right: details */}
        <div style={{ flex: '1 1 360px', minWidth: 0 }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <span
              style={{
                padding: '6px 16px',
                fontSize: 12,
                letterSpacing: 0.8,
                textTransform: 'uppercase',
                color: '#5a4bd6',
                background: '#efecff',
                borderRadius: 999,
              }}
            >
              {product?.category?.replace('-', ' ')}
            </span>
            <span
              style={{
                padding: '6px 16px',
                fontSize: 12,
                letterSpacing: 0.8,
                textTransform: 'uppercase',
                color: '#1f2540',
                background: '#eef0f6',
                borderRadius: 999,
              }}
            >
              {product.brand}
            </span>
          </div>

          <h1
            style={{
              margin: '24px 0 10px',
              fontSize: 36,
              lineHeight: 1.2,
              letterSpacing: -0.5,
              color: '#1f2540',
            }}
          >
            {product.title}
          </h1>

          <div style={{ fontSize: 14, color: '#7a82a3', letterSpacing: 0.3 }}>
            ⭐ {product.rating} &nbsp;·&nbsp; Product #{product.id}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 16,
              margin: '32px 0 10px',
            }}
          >
            <span style={{ fontSize: 40, fontWeight: 700, color: '#1f2540' }}>
              $
              {(product.price * (1 - product.discountPercentage / 100)).toFixed(
                2,
              )}
            </span>
            <span
              style={{
                fontSize: 18,
                color: '#9aa1bd',
                textDecoration: 'line-through',
              }}
            >
              ${product.price}
            </span>
            <span
              style={{
                padding: '4px 12px',
                fontSize: 13,
                color: '#fff',
                background: '#ff5d73',
                borderRadius: 999,
              }}
            >
              -{product.discountPercentage}%
            </span>
          </div>

          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: product.stock > 0 ? '#1f9d57' : '#e5484d',
            }}
          >
            {product.stock > 0
              ? `In stock (${product.stock} available)`
              : 'Out of stock'}
          </div>

          <hr
            style={{
              border: 'none',
              borderTop: '1px solid #eef0f6',
              margin: '32px 0',
            }}
          />

          <h3
            style={{
              margin: '0 0 12px',
              fontSize: 13,
              letterSpacing: 1,
              textTransform: 'uppercase',
              color: '#7a82a3',
            }}
          >
            Description
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: 15,
              lineHeight: 1.8,
              color: '#4a5170',
            }}
          >
            {product.description}
          </p>

          <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
            <button
              disabled={product.stock === 0}
              style={{
                flex: 1,
                padding: '16px 0',
                fontSize: 15,
                fontWeight: 600,
                color: '#fff',
                background: 'linear-gradient(135deg, #6a8dff, #a96bff)',
                border: 'none',
                borderRadius: 999,
                cursor: 'pointer',
                boxShadow: '0 10px 24px rgba(106,91,230,0.35)',
              }}
            >
              Add to cart
            </button>
            <button
              style={{
                flex: 1,
                padding: '16px 0',
                fontSize: 15,
                fontWeight: 600,
                color: '#5a4bd6',
                background: '#fff',
                border: '2px solid #6a5be6',
                borderRadius: 999,
                cursor: 'pointer',
              }}
            >
              Buy now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Product
