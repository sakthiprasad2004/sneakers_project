import React from 'react';

const Footer = () => (
  <footer className="mt-16 border-t border-slate-100 bg-white/80 backdrop-blur">
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
      <span>© {new Date().getFullYear()} SneakPeek. Crafted for drops.</span>
      <div className="flex gap-4">
        <a href="https://www.nike.com" target="_blank" rel="noreferrer" className="hover:text-black">
          Nike inspo
        </a>
        <a href="https://www.adidas.com" target="_blank" rel="noreferrer" className="hover:text-black">
          Adidas inspo
        </a>
        <a href="https://www.puma.com" target="_blank" rel="noreferrer" className="hover:text-black">
          Puma inspo
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
