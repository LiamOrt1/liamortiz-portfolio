function Footer() {
  return (
    <footer className="bg-green-300 text-white py-6 mt-10">
      <div className="text-center">
        <p className="mb-2">© {new Date().getFullYear()} Liam Ortiz</p>

        <div className="flex justify-center gap-6">
          <a
            href="https://github.com/LiamOrt1"
            target="_blank"
            className="hover:text-blue-400"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;