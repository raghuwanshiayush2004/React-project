// src/components/LoginForm.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { FaGem, FaEye, FaEyeSlash, FaEnvelope, FaLock } from 'react-icons/fa';

const LoginForm = ({ onLogin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Validate credentials (in real app, this would be an API call)
      if (email && password.length >= 6) {
        const mockToken = `jewelry-auth-${Date.now()}`;
        onLogin(mockToken);
        navigate('/home');
      } else {
        setError('Please enter valid credentials (password must be at least 6 characters)');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    // In a real app, this would trigger Google OAuth flow
    setTimeout(() => {
      const mockToken = `google-auth-${Date.now()}`;
      onLogin(mockToken);
      navigate('/home');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Side - Branding & Image */}
      <div className="md:w-1/2 relative overflow-hidden jewelry-gradient">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 text-white">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <FaGem className="text-5xl mr-3" />
              <h1 className="text-5xl font-bold font-['Playfair_Display']">ASSHAYA</h1>
            </div>
            <h2 className="text-3xl font-light tracking-widest">TRITTA SERIES</h2>
            <p className="mt-4 text-xl opacity-90">Premium Jewelry Collection</p>
          </div>
          
          <div className="mt-8 text-center max-w-md">
            <p className="text-lg mb-6">
              "Discover the elegance of our exclusive jewelry collection, 
              where every piece tells a story of craftsmanship and luxury."
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-1 bg-white opacity-50"></div>
              <span className="text-sm">SINCE 1990</span>
              <div className="w-16 h-1 bg-white opacity-50"></div>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white opacity-20 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 border-2 border-white opacity-10 rounded-full"></div>
        <div className="absolute top-1/2 right-1/3 w-10 h-10 border border-white opacity-30"></div>
      </div>

      {/* Right Side - Login Form */}
      <div className="md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md jewelry-card rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-6">
            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center">
                <FaEnvelope className="mr-2" />
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="Enter your email"
                  required
                />
                <FaEnvelope className="absolute left-4 top-3.5 text-gray-400" />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center">
                <FaLock className="mr-2" />
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pl-12 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="Enter your password"
                  required
                  minLength="6"
                />
                <FaLock className="absolute left-4 top-3.5 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <span className="text-sm text-gray-700">Remember me</span>
              </label>
              <button
                type="button"
                className="text-sm text-purple-600 hover:text-purple-800 font-medium"
              >
                Forgot password?
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full jewelry-gradient text-white py-3.5 rounded-xl font-medium hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>

            {/* Divider */}
            <div className="relative flex items-center justify-center">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="flex-shrink mx-4 text-gray-500 text-sm">OR</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>

            {/* Google Login Button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full flex items-center justify-center py-3.5 border border-gray-300 rounded-xl font-medium hover:bg-gray-50 transition-all disabled:opacity-50"
            >
              <FcGoogle className="text-xl mr-3" />
              Sign in with Google
            </button>

            {/* Sign Up Link */}
            <div className="text-center text-sm text-gray-600 mt-8">
              Don't have an account?{' '}
              <button
                type="button"
                className="text-purple-600 hover:text-purple-800 font-medium"
                onClick={() => alert('Sign up functionality would be implemented here')}
              >
                Sign up now
              </button>
            </div>
          </form>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500">
              <button className="hover:text-gray-700">Privacy Policy</button>
              <span>•</span>
              <button className="hover:text-gray-700">Terms of Service</button>
              <span>•</span>
              <button className="hover:text-gray-700">Contact Support</button>
            </div>
            <p className="text-center text-xs text-gray-400 mt-4">
              © 2024 Asshaya Trittia Series. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;