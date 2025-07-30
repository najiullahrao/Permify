import { AlertCircle, ArrowRight, Lock, Mail, User, UserPlus } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup';

const signupSchema = yup.object().shape({
  name: yup
    .string()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters'),
  email: yup
    .string()
    .email('Invalid email')
    .required('Email is required'),
  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [validationError, setValidationError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setValidationError('');
    setIsLoading(true);

    try {
      await signupSchema.validate({ name, email, password });
    } catch (validationErr: any) {
      setValidationError(validationErr.message);
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      let data = {};
      try {
        data = await res.json();
      } catch {
        // If response is empty or not JSON, data stays empty
      }

      if (!res.ok) throw new Error((data as any).message || 'Signup failed');
      navigate('/login');
    } catch (err: any) {
      setError(err.message || 'Signup failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center px-4 relative overflow-hidden">
  
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
  </div>

  <form 
    onSubmit={handleSignup} 
    className="w-full max-w-md bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/20 relative" 
    noValidate
  >
    <div className="text-center mb-8">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4 shadow-lg">
        <UserPlus className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
        Create Your Account
      </h2>
      <p className="text-gray-500 text-sm mt-2">
        Join us today! Please fill in your details
      </p>
    </div>

    {validationError && (
      <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
        <span className="text-red-700 text-sm">{validationError}</span>
      </div>
    )}
    {error && (
      <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
        <span className="text-red-700 text-sm">{error}</span>
      </div>
    )}

    <div className="mb-4">
      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
        Full Name
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <User className="h-5 w-5 text-gray-400" />
        </div>
        <input
          id="name"
          type="text"
          placeholder="Enter your full name"
          className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 bg-white/70 backdrop-blur-sm transition-all duration-200 hover:border-gray-300"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
      </div>
    </div>

    <div className="mb-4">
      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
        Email Address
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Mail className="h-5 w-5 text-gray-400" />
        </div>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 bg-white/70 backdrop-blur-sm transition-all duration-200 hover:border-gray-300"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
      </div>
    </div>

    <div className="mb-6">
      <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
        Password
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Lock className="h-5 w-5 text-gray-400" />
        </div>
        <input
          id="password"
          type="password"
          placeholder="Create a strong password"
          className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 bg-white/70 backdrop-blur-sm transition-all duration-200 hover:border-gray-300"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button
          type="button"
          className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
        >
        </button>
      </div>
    </div>

    <button
      type="submit"
      disabled={isLoading}
      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:from-blue-600 hover:to-purple-600 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 group"
    >
      {isLoading ? (
        <>
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          Signing up...
        </>
      ) : (
        <>
          Sign Up
          <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
        </>
      )}
    </button>

    <div className="flex items-center my-6">
      <div className="flex-1 border-t border-gray-200"></div>
      <span className="px-4 text-sm text-gray-500 bg-white">or</span>
      <div className="flex-1 border-t border-gray-200"></div>
    </div>

    <div className="text-center">
      <p className="text-sm text-gray-600">
        Already have an account?{' '}
        <span
          onClick={() => navigate('/login')}
          className="text-blue-600 hover:text-blue-700 font-semibold cursor-pointer transition-colors duration-200 hover:underline"
        >
          Log in
        </span>
      </p>
    </div>
  </form>
</div>
  );
};

export default SignupPage;
