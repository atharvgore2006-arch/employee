import React from "react";
import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

const NotFound = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        padding: "40px",
      }}
    >
      <div
        className="error-widget"
        style={{ maxWidth: "400px", padding: "60px 40px" }}
      >
        <h1 className="error-title" style={{ fontSize: "6rem" }}>
          404
        </h1>
        <h3 className="error-subtitle">Page Not Found</h3>
        <ShieldAlert size={64} className="error-icon" />
        <p className="error-desc" style={{ fontSize: "1.1rem" }}>
          Sorry, the page you are looking for doesn't exist.
        </p>
        <Link to="/">
          <button
            className="btn-danger"
            style={{ fontSize: "1.1rem", padding: "12px 32px" }}
          >
            Go Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
