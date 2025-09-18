export default function Footer() {
  return (
    <footer className="bg-black/70 backdrop-blur-md border-t border-purple-500/30 py-8 mt-20">
      <div className="container mx-auto px-4 text-center text-purple-200">
        <p>© 2025 TeleVerse Event. All rights reserved.</p>
        <div className="mt-4 flex justify-center space-x-6">
          <a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-purple-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-purple-400 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}