import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-xl font-bold text-blue-600">
        🛒 ShopNext
      </Link>
      <div className="flex items-center gap-4">
        {session && (
          <Link href="/cart" className="text-gray-700 hover:text-blue-600">
            Cart
          </Link>
        )}
        {session ? (
          <>
            <span className="text-gray-600 text-sm">{session.user.name}</span>
            <button
              data-testid="signout-button"
              onClick={() => signOut()}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Sign Out
            </button>
          </>
        ) : (
          <button
            data-testid="signin-button"
            onClick={() => signIn()}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}