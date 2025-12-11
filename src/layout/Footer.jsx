import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      {/* TOP HANDLE */}
      <div className="footer-top">@krishibandh</div>

      {/* MIDDLE CONTENT */}
      <div className="footer-content">
        {/* LEFT */}
        <div className="footer-left">
          <p>Email: krishbandh@gamil.com</p>
          <p>contact :XXXXXXXXXXXX</p>
        </div>

        {/* DIVIDER */}
        <div className="footer-divider"></div>

        {/* RIGHT */}
        <div className="footer-right">
          <p>Address: Maharashtra 4564</p>
        </div>
      </div>
    </footer>
  );
}
