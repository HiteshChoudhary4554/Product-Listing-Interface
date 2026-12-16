function ProductCard({ product }) {
  return (
    <div
      key={product.id}
      style={{
        width: 260,
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 6px 20px rgba(30,40,90,0.12)",
        overflow: "hidden",
        fontFamily: "Segoe UI, Roboto, Arial, sans-serif",
      }}
    >
      <div style={{ position: "relative", height: 220, background: "#f3f4f9" }}>
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            padding: "4px 10px",
            fontSize: 11,
            textTransform: "capitalize",
            color: "#5a4bd6",
            background: "#efecff",
            borderRadius: 999,
          }}
        >
          {product.category.replace("-", " ")}
        </span>
        <span
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            padding: "4px 10px",
            fontSize: 11,
            color: "#fff",
            background: "rgba(31,37,64,0.75)",
            borderRadius: 999,
          }}
        >
          #{product.id}
        </span>
      </div>

      <div style={{ display: "flex", gap: 8, padding: "10px 14px 0" }}>
        {product.images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`${product.title} ${i + 1}`}
            style={{
              width: 44,
              height: 44,
              objectFit: "cover",
              borderRadius: 8,
              border: "1px solid #eef0f6",
              background: "#f3f4f9",
            }}
          />
        ))}
      </div>

      <div style={{ padding: "12px 14px 16px" }}>
        <h3
          style={{
            margin: 0,
            fontSize: 16,
            color: "#1f2540",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {product.title}
        </h3>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 12,
          }}
        >
          <span style={{ fontSize: 20, fontWeight: 700, color: "#1f2540" }}>
            ${product.price}
          </span>
          <button
            style={{
              padding: "8px 16px",
              fontSize: 13,
              color: "#fff",
              background: "linear-gradient(135deg, #6a8dff, #a96bff)",
              border: "none",
              borderRadius: 999,
              cursor: "pointer",
            }}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
