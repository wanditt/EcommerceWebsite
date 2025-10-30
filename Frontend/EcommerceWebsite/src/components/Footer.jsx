const Footer = () => {
  return (
    <footer
      style={{
        padding: "1rem",
        background: "#f4f4f4",
        textAlign: "center",
        marginTop: "2rem",
        borderTop: "1px solid #ddd",
      }}
    >
      <p style={{ margin: 0 }}>© {new Date().getFullYear()} Ecommerce Website</p>
      <small>All rights reserved.</small>
    </footer>
  );
};

export default Footer;