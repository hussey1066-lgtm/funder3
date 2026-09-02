


import Link from "next/link";

export default function BusinessBuyListingsPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "white",
        padding: "50px 20px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          marginBottom: "20px",
          textAlign: "center",
          textTransform: "lowercase",
        }}
      >
        businesses for sale
      </h1>

      <p
        style={{
          fontSize: "16px",
          marginBottom: "40px",
          textAlign: "center",
          maxWidth: "650px",
          marginLeft: "auto",
          marginRight: "auto",
          textTransform: "lowercase",
        }}
      >
        browse verified businesses for sale. connect with owners, brokers or agents.
        explore opportunities across sectors and locations.
      </p>

      <div
        style={{
          maxWidth: "650px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "25px",
        }}
      >
        {/* listing 1 */}
        <div
          style={{
            background: "#111",
            padding: "25px",
            borderRadius: "8px",
            border: "1px solid #333",
          }}
        >
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            ai tech startup — £250,000
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            profitable ai automation platform with recurring revenue and strong client
            base.
          </p>

          <p
            style={{
              fontSize: "13px",
              opacity: 0.7,
              marginTop: "10px",
              textTransform: "lowercase",
            }}
          >
            location: london
          </p>

          <Link
            href="/businesses-for-sale/1"
            style={{
              display: "inline-block",
              marginTop: "20px",
              padding: "12px 18px",
              background: "#222",
              borderRadius: "6px",
              border: "1px solid #444",
              color: "white",
              textDecoration: "none",
              textTransform: "lowercase",
              fontSize: "14px",
            }}
          >
            view details
          </Link>
        </div>

        {/* listing 2 */}
        <div
          style={{
            background: "#111",
            padding: "25px",
            borderRadius: "8px",
            border: "1px solid #333",
          }}
        >
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            ecommerce brand — £120,000
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            established online store with strong monthly sales and automated fulfilment.
          </p>

          <p
            style={{
              fontSize: "13px",
              opacity: 0.7,
              marginTop: "10px",
              textTransform: "lowercase",
            }}
          >
            location: manchester
          </p>

          <Link
            href="/businesses-for-sale/2"
            style={{
              display: "inline-block",
              marginTop: "20px",
              padding: "12px 18px",
              background: "#222",
              borderRadius: "6px",
              border: "1px solid #444",
              color: "white",
              textDecoration: "none",
              textTransform: "lowercase",
              fontSize: "14px",
            }}
          >
            view details
          </Link>
        </div>

        {/* listing 3 */}
        <div
          style={{
            background: "#111",
            padding: "25px",
            borderRadius: "8px",
            border: "1px solid #333",
          }}
        >
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "10px",
              textTransform: "lowercase",
            }}
          >
            café & bakery — £85,000
          </h2>

          <p style={{ fontSize: "14px", opacity: 0.9 }}>
            popular local café with strong footfall, loyal customers and profitable
            daily operations.
          </p>

          <p
            style={{
              fontSize: "13px",
              opacity: 0.7,
              marginTop: "10px",
              textTransform: "lowercase",
            }}
          >
            location: leeds
          </p>

          <Link
            href="/businesses-for-sale/3"
            style={{
              display: "inline-block",
              marginTop: "20px",
              padding: "12px 18px",
              background: "#222",
              borderRadius: "6px",
              border: "1px solid #444",
              color: "white",
              textDecoration: "none",
              textTransform: "lowercase",
              fontSize: "14px",
            }}
          >
            view details
          </Link>
        </div>
      </div>

      <p
        style={{
          marginTop: "50px",
          textAlign: "center",
          fontSize: "14px",
          opacity: 0.8,
          textTransform: "lowercase",
        }}
      >
        if you need help, message or call us anytime.
      </p>
    </div>
  );
}
