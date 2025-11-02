import Link from "next/link";

export default function Footer() {
  const navItems = ["HOME", "HEADPHONES", "SPEAKERS", "EARPHONES"];
  return (
    <footer className="bg-[#101010]">
      <nav className="w-full bg-[#0E0E0E] text-white h-20 flex items-center px-8 border-b border-gray-800 max-w-6xl mx-auto">
        <div className="font-extrabold text-xl tracking-wide">audiophile</div>

        <div className="flex-1 flex justify-center space-x-10 ml-20">
          {navItems.map((item) => {
            const path = item === "HOME" ? "/" : `/products/categories/${item.toLowerCase()}`;
            return (
              <Link
                key={item}
                href={path}
                className="text-[13px] font-light uppercase tracking-[2px] hover:text-[#D87D4A] transition-colors"
              >
                {item}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-8 py-12">
        <p className="leading-[25px] text-gray-400 mb-8">
          Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio. Come and visit our demo facility - we’re open 7 days a week.
        </p>

       

        <div className="flex justify-between items-center">
          <div className="text-gray-400 text-sm">© 2021 All Rights Reserved</div>
          <div className="flex space-x-4">
            <Link href="https://www.facebook.com" className="text-gray-400 hover:text-white transition-colors">
              F
            </Link>
            <Link href="https://www.twitter.com" className="text-gray-400 hover:text-white transition-colors">
              T
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}