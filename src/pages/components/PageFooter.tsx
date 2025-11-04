function PageFooter() {
  return (
    // Footer
    <footer className="bg-primary text-center text-white mt-4 fixed-bottom">
      {/* Copyright */}
      <div
        className="text-center p-3"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
      >
        © 2025 Copyright:
        {/* Cambiamos href="https://" por href="#!" o la URL real */}
        <a className="text-white" href="#!">
          Mipagina.com
        </a>
      </div>
      {/* Copyright */}
    </footer>
  );
}

export default PageFooter;
