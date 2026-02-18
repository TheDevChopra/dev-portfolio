import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black py-12 text-center">
            <div className="flex justify-center gap-8 mb-8">
                <Link href="mailto:hello@example.com" className="text-gray-400 hover:text-white transition-colors">Email</Link>
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</Link>
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</Link>
            </div>
            <p className="text-sm text-gray-600">
                &copy; {new Date().getFullYear()} Dev Chopra. Zero &rarr; One.
            </p>
        </footer>
    );
}
