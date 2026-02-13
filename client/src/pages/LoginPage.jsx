// import React, { useContext, useState } from 'react'
// import assets from '../assets/assets'
// import { AuthContext } from '../../context/AuthContext'

// const LoginPage = () => {
//   const [currentState, setCurrentState] = useState('Login')
//   const [fullName, setFullName] = useState('')
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [bio, setBio] = useState('')
//   const [isDataSubmitted, setIsDataSubmitted] = useState(false)

//   const {login}=useContext(AuthContext)


//   const onSubmitHandler = (e) => {
//     e.preventDefault()

//     // Frontend-only flow
//     if (currentState === 'Sign up' && !isDataSubmitted) {
//       setIsDataSubmitted(true)
//       return
//     }

//     login(currentState === "Sign up" ? 'signup': 'login' ,{fullName,email,password,bio})
//   }

//   return (
//     <div className="min-h-screen bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl">
      
//       {/* Left Section */}
//       <img
//         src={assets.logo_big}
//         alt="App Logo"
//         className="w-[min(30vw,250px)]"
//       />

//       {/* Right Section */}
//       <form
//         onSubmit={onSubmitHandler}
//         className="border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg"
//       >
//         <h2 className="font-medium text-2xl flex justify-between items-center">
//           {currentState}
//           {isDataSubmitted && (
//             <img
//               onClick={() => setIsDataSubmitted(false)}
//               src={assets.arrow_icon}
//               alt="back"
//               className="w-5 cursor-pointer"
//             />
//           )}
//         </h2>

//         {/* Full Name */}
//         {currentState === 'Sign Up' && !isDataSubmitted && (
//           <input
//             type="text"
//             placeholder="Full Name"
//             value={fullName}
//             onChange={(e) => setFullName(e.target.value)}
//             className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             required
//           />
//         )}

//         {/* Email & Password */}
//         {!isDataSubmitted && (
//           <>
//             <input
//               type="email"
//               placeholder="Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               required
//             />

//             <input
//               type="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               required
//             />
//           </>
//         )}

//         {/* Bio Step */}
//         {currentState === 'Sign Up' && isDataSubmitted && (
//           <textarea
//             rows={4}
//             placeholder="Provide a short bio..."
//             value={bio}
//             onChange={(e) => setBio(e.target.value)}
//             className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             required
//           />
//         )}

//         <button
//           type="submit"
//           className="py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer hover:opacity-90 transition"
//         >
//           {currentState === 'Sign Up' ? 'Create Account' : 'Login Now'}
//         </button>

//         <div className="flex items-center gap-2 text-sm text-gray-500">
//           <input type="checkbox" required />
//           <span>Agree to the terms of use & privacy policy.</span>
//         </div>

//         <div className="text-center">
//           {currentState === 'Sign Up' ? (
//             <p className="text-sm text-gray-600">
//               Already have an account?{' '}
//               <span
//                 className="font-medium text-violet-500 cursor-pointer"
//                 onClick={() => {
//                   setCurrentState('Login')
//                   setIsDataSubmitted(false)
//                 }}
//               >
//                 Login
//               </span>
//             </p>
//           ) : (
//             <p className="text-sm text-gray-600">
//               Don’t have an account?{' '}
//               <span
//                 className="font-medium text-violet-500 cursor-pointer"
//                 onClick={() => setCurrentState('Sign Up')}
//               >
//                 Sign Up
//               </span>
//             </p>
//           )}
//         </div>
//       </form>
//     </div>
//   )
// }

// export default LoginPage
import React, { useContext, useState } from 'react';
import assets from '../assets/assets';
import { AuthContext } from '../../context/AuthContext';

const LoginPage = () => {
  const [currentState, setCurrentState] = useState('login'); // 'login' or 'signup' (lowercase)
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [bio, setBio] = useState('');
  const [isDataSubmitted, setIsDataSubmitted] = useState(false);

  const { login } = useContext(AuthContext);

  const onSubmitHandler = (e) => {
    e.preventDefault();

    // Multi-step signup: first collect fullName/email/password, then bio
    if (currentState === 'signup' && !isDataSubmitted) {
      setIsDataSubmitted(true);
      return;
    }

    // Prepare payload
    const payload =
      currentState === 'signup'
        ? { fullName, email, password, bio }
        : { email, password };

    login(currentState, payload);
  };

  return (
    <div className="min-h-screen bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl">
      
      {/* Left Section */}
      <img
        src={assets.logo_big}
        alt="App Logo"
        className="w-[min(30vw,250px)]"
      />

      {/* Right Section */}
      <form
        onSubmit={onSubmitHandler}
        className="border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg"
      >
        <h2 className="font-medium text-2xl flex justify-between items-center">
          {currentState === 'signup' ? 'Sign Up' : 'Login'}
          {isDataSubmitted && (
            <img
              onClick={() => setIsDataSubmitted(false)}
              src={assets.arrow_icon}
              alt="back"
              className="w-5 cursor-pointer"
            />
          )}
        </h2>

        {/* Full Name - only on first step of signup */}
        {currentState === 'signup' && !isDataSubmitted && (
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        )}

        {/* Email & Password */}
        {!isDataSubmitted && (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </>
        )}

        {/* Bio Step */}
        {currentState === 'signup' && isDataSubmitted && (
          <textarea
            rows={4}
            placeholder="Provide a short bio..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        )}

        <button
          type="submit"
          className="py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer hover:opacity-90 transition"
        >
          {currentState === 'signup' ? 'Create Account' : 'Login Now'}
        </button>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <input type="checkbox" required />
          <span>Agree to the terms of use & privacy policy.</span>
        </div>

        <div className="text-center">
          {currentState === 'signup' ? (
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <span
                className="font-medium text-violet-500 cursor-pointer"
                onClick={() => {
                  setCurrentState('login');
                  setIsDataSubmitted(false);
                }}
              >
                Login
              </span>
            </p>
          ) : (
            <p className="text-sm text-gray-600">
              Don’t have an account?{' '}
              <span
                className="font-medium text-violet-500 cursor-pointer"
                onClick={() => setCurrentState('signup')}
              >
                Sign Up
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
