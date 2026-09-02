"use client";
"use client";

"use client";

import { useRouter } from "next/navigation";

export default function LoanStartPage() {
  const router = useRouter();

  const options = [
    {
      label: "personal loan",
      description: "apply for a personal loan today",
      route: "/applications/personal",
    },
    {
      label: "business loan",
      description: "apply for a business loan today",
      route: "/applications/business",
    },
  ];

  const handleClick = (route: string) => {
    router.push(route);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "white",
        padding: "40px 20px",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "28px", marginBottom: "10px" }}>
        choose your loan type
      </h1>
      <p style={{ fontSize: "16px", marginBottom: "30px" }}>
        select the option that best fits your needs
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "30px",
          alignItems: "center",
        }}
      >
        {options.map((opt, index) => (
          <div
            key={index}
            onClick={() => handleClick(opt.route)}
            style={{
              width: "200px",
              height: "200px",
              background: "#111",
              borderRadius: "50%",
              border: "2px solid #333",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
              padding: "14px",
              boxSizing: "border-box",
              transition: "all 0.3s ease-out",
            }}
          >
            <strong style={{ fontSize: "16px", textTransform: "lowercase" }}>
              {opt.label}
            </strong>
            <p
              style={{
                fontSize: "12px",
                marginTop: "8px",
                textTransform: "lowercase",
              }}
            >
              {opt.description}
            </p>
          </div>
        ))}
      </div>

      <p style={{ marginTop: "40px", fontSize: "14px" }}>
        if you need help, message or call us anytime.
      </p>
    </div>
  );
}
