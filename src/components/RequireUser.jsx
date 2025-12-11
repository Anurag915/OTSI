import { useUser, SignInButton } from "@clerk/clerk-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom"; // if using react-router

export function RequireUser({ children }) {
  const { isSignedIn, isLoaded } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      // either open hosted sign-in or redirect to a sign-in route
      // navigate("/sign-in"); // if you have a sign-in route
    }
  }, [isLoaded, isSignedIn]);

  if (!isLoaded) return null;
  if (!isSignedIn) {
    return (
      <div className="p-6 bg-white rounded shadow text-center">
        <p className="mb-3">You must sign in to continue</p>
        <SignInButton>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Sign in</button>
        </SignInButton>
      </div>
    );
  }

  return children;
}
