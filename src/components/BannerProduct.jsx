function BannerProduct({ product }) {
  return (
    <div
      style={{
        width: "100%",
        height: 160,
        display: "flex",
        alignItems: "center",
        gap: 24,
        padding: "0 32px",
        boxSizing: "border-box",
        background: "linear-gradient(135deg, #1f2540, #4b3bb8)",
        color: "#fff",
        fontFamily: "Segoe UI, Roboto, Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        style={{
          height: 120,
          width: 120,
          objectFit: "cover",
          borderRadius: 14,
          background: "#fff",
          flexShrink: 0,
        }}
      />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 12,
            opacity: 0.85,
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          <span>{product.category}</span>
          <span>•</span>
          <span>{product.brand}</span>
        </div>

        <h2
          style={{
            margin: "6px 0 4px",
            fontSize: 24,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {product.title}
        </h2>

        <p
          style={{
            margin: 0,
            fontSize: 14,
            opacity: 0.85,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {product.description}
        </p>
      </div>

      <div style={{ textAlign: "right", flexShrink: 0 }}>
        <div style={{ fontSize: 28, fontWeight: 700 }}>
          ${(product.price * (1 - product.discountPercentage / 100)).toFixed(2)}
        </div>
        <div style={{ fontSize: 13, opacity: 0.75 }}>
          <span style={{ textDecoration: "line-through" }}>
            ${product.price}
          </span>{" "}
          <span
            style={{
              background: "#ff5d73",
              padding: "2px 8px",
              borderRadius: 999,
            }}
          >
            -{product.discountPercentage}%
          </span>
        </div>
        <div style={{ marginTop: 6, fontSize: 13 }}>
          ⭐ {product.rating} · {product.stock} in stock
        </div>
      </div>
    </div>
  );
}

export default BannerProduct;
