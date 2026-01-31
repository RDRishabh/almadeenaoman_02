export default function Footer() {
  return (
    <footer className="bg-[#0B0D10] py-12 border-t border-white/5 text-center">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <h2 className="text-2xl font-playfair text-[#F6F1E8] mb-4">
          AL MADEENA
        </h2>

        <div className="flex gap-6 mb-8 text-[#7C818A] text-sm">
          <a href="#" className="hover:text-[#C8A96A] transition-colors">
            LinkedIn
          </a>
          <a href="#" className="hover:text-[#C8A96A] transition-colors">
            Instagram
          </a>
          <a href="#" className="hover:text-[#C8A96A] transition-colors">
            Privacy Policy
          </a>
        </div>

        <p className="text-[#7C818A] text-xs opacity-50">
          © 2024 Al Madeena Construction Service & Business. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
