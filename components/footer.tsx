import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full bg-[#030610] pt-16 pb-8 border-t border-blue-900/40 mt-20">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          
          <div className="col-span-2 md:col-span-1">
            <div className="text-3xl font-bold text-blue-500 mb-4">Zerbrg</div>
            <p className="text-gray-500 text-sm">
              Menyediakan layanan server hosting terbaik dan termurah untuk kebutuhan gaming Anda.
            </p>
          </div>

          
          <div className="flex flex-col gap-3">
            <h5 className="text-white font-semibold text-3xl mb-2">Products</h5>
            <Link href="#" className="text-gray-500 hover:text-blue-400 text-sm">Minecraft Hosting</Link>
            <Link href="#" className="text-gray-500 hover:text-blue-400 text-sm">Dedicated Servers</Link>
            <Link href="#" className="text-gray-500 hover:text-blue-400 text-sm">VPS Hosting</Link>
          </div>

          
          <div className="flex flex-col gap-3">
            <h5 className="text-white font-semibold text-3xl mb-2">Solutions</h5>
            <Link href="#" className="text-gray-500 hover:text-blue-400 text-sm">For Communities</Link>
            <Link href="#" className="text-gray-500 hover:text-blue-400 text-sm">For Developers</Link>
            <Link href="#" className="text-gray-500 hover:text-blue-400 text-sm">Enterprise</Link>
          </div>

          
          <div className="flex flex-col gap-3">
            <h5 className="text-white font-semibold text-3xl mb-2">Support</h5>
            <Link href="#" className="text-gray-500 hover:text-blue-400 text-sm">Help Center</Link>
            <Link href="#" className="text-gray-500 hover:text-blue-400 text-sm">Documentation</Link>
            <Link href="#" className="text-gray-500 hover:text-blue-400 text-sm">System Status</Link>
          </div>

          
          <div className="flex flex-col gap-3">
            <h5 className="text-white font-semibold text-3xl mb-2">Legal</h5>
            <Link href="#" className="text-gray-500 hover:text-blue-400 text-sm">Terms of Service</Link>
            <Link href="#" className="text-gray-500 hover:text-blue-400 text-sm">Privacy Policy</Link>
            <Link href="#" className="text-gray-500 hover:text-blue-400 text-sm">Refund Policy</Link>
          </div>
        </div>

        
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>© 2026 Zerbrg. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-gray-300">Twitter</Link>
            <Link href="#" className="hover:text-gray-300">Discord</Link>
            <Link href="#" className="hover:text-gray-300">GitHub</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
