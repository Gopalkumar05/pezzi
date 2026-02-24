


// import React, { useState } from 'react';

// const Login = () => {
//   const [isSignUpActive, setIsSignUpActive] = useState(false);

//   const handleSignUpClick = () => {
//     setIsSignUpActive(true);
//   };

//   const handleSignInClick = () => {
//     setIsSignUpActive(false);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex items-center justify-center p-4 font-sans">
//       <div className="relative w-full max-w-4xl min-h-[550px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        
//         {/* Sign Up Form */}
//         <div className={`
//           absolute top-0 h-full w-full md:w-1/2 flex justify-center items-center
//           transition-all duration-700 ease-in-out
//           ${isSignUpActive ? 'md:translate-x-full opacity-100 z-10' : 'md:translate-x-0 opacity-0 z-0'}
//           left-0
//         `}>
//           <form className="w-4/5 flex flex-col items-center">
//             <h1 className="text-3xl font-bold mb-5 text-gray-800">Create Account</h1>
            
//             <div className="relative w-full my-2.5">
//               <i className="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//               <input 
//                 type="text" 
//                 placeholder="Name" 
//                 required
//                 className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-primary transition"
//               />
//             </div>

//             <div className="relative w-full my-2.5">
//               <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//               <input 
//                 type="email" 
//                 placeholder="Email" 
//                 required
//                 className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-primary transition"
//               />
//             </div>

//             <div className="relative w-full my-2.5">
//               <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//               <input 
//                 type="password" 
//                 placeholder="Password" 
//                 required
//                 className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-primary transition"
//               />
//             </div>

//             <button className="mt-4 px-10 py-3 rounded-full bg-gradient-to-r from-primary to-primary-dark text-white font-semibold cursor-pointer transition-transform hover:-translate-y-1 hover:shadow-lg">
//               Sign Up
//             </button>
//           </form>
//         </div>

//         {/* Sign In Form */}
//         <div className={`
//           absolute top-0 h-full w-full md:w-1/2 flex justify-center items-center
//           transition-all duration-700 ease-in-out
//           ${isSignUpActive ? 'md:translate-x-full opacity-0 z-0' : 'md:translate-x-0 opacity-100 z-10'}
//           left-0
//         `}>
//           <form className="w-4/5 flex flex-col items-center">
//             <h1 className="text-3xl font-bold mb-5 text-gray-800">Sign in</h1>
            
//             <div className="relative w-full my-2.5">
//               <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//               <input 
//                 type="email" 
//                 placeholder="Email" 
//                 required
//                 className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-primary transition"
//               />
//             </div>

//             <div className="relative w-full my-2.5">
//               <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//               <input 
//                 type="password" 
//                 placeholder="Password" 
//                 required
//                 className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-primary transition"
//               />
//             </div>

//             <a href="#" className="text-sm text-gray-600 hover:text-primary my-2.5">
//               Forgot your password?
//             </a>

//             <button className="mt-4 px-10 py-3 rounded-full bg-gradient-to-r from-primary to-primary-dark text-white font-semibold cursor-pointer transition-transform hover:-translate-y-1 hover:shadow-lg">
//               Sign In
//             </button>
//           </form>
//         </div>

//         {/* Overlay Container */}
//         <div className={`
//           absolute top-0 left-0 md:left-1/2 w-full md:w-1/2 h-full overflow-hidden transition-all duration-700 ease-in-out z-20
//           ${isSignUpActive ? 'md:-translate-x-full' : 'md:translate-x-0'}
//         `}>
//           <div className={`
//             relative -left-full md:-left-full w-full md:w-[200%] h-full 
//             bg-gradient-to-r from-primary to-primary-dark text-white
//             transition-all duration-700 ease-in-out
//             ${isSignUpActive ? 'md:translate-x-1/2' : 'md:translate-x-0'}
//           `}>
            
//             {/* Overlay Left - Shown when Sign Up is active */}
//             <div className={`
//               absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8
//               transition-all duration-700 ease-in-out
//               ${isSignUpActive ? 'md:translate-x-0 opacity-100' : 'md:-translate-x-1/5 opacity-0'}
//               top-0 left-0
//             `}>
//               <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
//               <p className="mb-8">Already have an account?</p>
//               <button 
//                 onClick={handleSignInClick}
//                 className="px-10 py-3 rounded-full border-2 border-white bg-transparent text-white font-semibold cursor-pointer transition-transform hover:-translate-y-1 hover:bg-white hover:text-primary"
//               >
//                 Sign In
//               </button>
//             </div>

//             {/* Overlay Right - Shown when Sign In is active */}
//             <div className={`
//               absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8
//               transition-all duration-700 ease-in-out
//               ${isSignUpActive ? 'md:translate-x-0 opacity-0' : 'md:translate-x-0 opacity-100'}
//               top-0 right-0
//             `}>
//               <h1 className="text-3xl font-bold mb-4">Hello Friend!</h1>
//               <p className="mb-8">Enter your details and start journey with us</p>
//               <button 
//                 onClick={handleSignUpClick}
//                 className="px-10 py-3 rounded-full border-2 border-white bg-transparent text-white font-semibold cursor-pointer transition-transform hover:-translate-y-1 hover:bg-white hover:text-primary"
//               >
//                 Sign Up
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from 'react';

// const Login = () => {
//   const [isSignUpActive, setIsSignUpActive] = useState(false);
//   const [signInMethod, setSignInMethod] = useState('email'); // 'email' or 'mobile'
//   const [signUpMethod, setSignUpMethod] = useState('email'); // for sign up as well

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex items-center justify-center p-4">
//       <div className="relative w-full max-w-4xl min-h-[550px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        
//         {/* Sign Up Form */}
//         <div className={`absolute top-0 h-full w-full md:w-1/2 flex justify-center items-center transition-all duration-700 ease-in-out left-0 ${
//           isSignUpActive ? 'md:translate-x-full opacity-100 z-10' : 'md:translate-x-0 opacity-0 z-0'
//         }`}>
//           <form className="w-4/5 flex flex-col items-center">
//             <h1 className="text-3xl font-bold mb-5 text-gray-800">Create Account</h1>
            
//             {/* Sign Up Method Toggle */}
//             <div className="flex bg-gray-100 rounded-lg p-1 mb-4 w-full">
//               <button
//                 type="button"
//                 onClick={() => setSignUpMethod('email')}
//                 className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
//                   signUpMethod === 'email' 
//                     ? 'bg-white text-[#4361ee] shadow' 
//                     : 'text-gray-600 hover:text-[#4361ee]'
//                 }`}
//               >
//                 <i className="fas fa-envelope mr-2"></i>Email
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setSignUpMethod('mobile')}
//                 className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
//                   signUpMethod === 'mobile' 
//                     ? 'bg-white text-[#4361ee] shadow' 
//                     : 'text-gray-600 hover:text-[#4361ee]'
//                 }`}
//               >
//                 <i className="fas fa-phone mr-2"></i>Mobile
//               </button>
//             </div>

//             <div className="relative w-full my-2.5">
//               <i className="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//               <input 
//                 type="text" 
//                 placeholder="Full Name" 
//                 required
//                 className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//               />
//             </div>

//             {signUpMethod === 'email' ? (
//               <div className="relative w-full my-2.5">
//                 <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//                 <input 
//                   type="email" 
//                   placeholder="Email Address" 
//                   required
//                   className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//                 />
//               </div>
//             ) : (
//               <div className="relative w-full my-2.5">
//                 <i className="fas fa-phone absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//                 <input 
//                   type="tel" 
//                   placeholder="Mobile Number" 
//                   pattern="[0-9]{10}"
//                   required
//                   className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//                 />
//               </div>
//             )}

//             <div className="relative w-full my-2.5">
//               <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//               <input 
//                 type="password" 
//                 placeholder="Password" 
//                 required
//                 className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//               />
//             </div>

//             <button className="mt-4 px-10 py-3 rounded-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white font-semibold cursor-pointer transition-transform hover:-translate-y-1 hover:shadow-lg">
//               Sign Up
//             </button>
//           </form>
//         </div>

//         {/* Sign In Form */}
//         <div className={`absolute top-0 h-full w-full md:w-1/2 flex justify-center items-center transition-all duration-700 ease-in-out left-0 ${
//           isSignUpActive ? 'md:translate-x-full opacity-0 z-0' : 'md:translate-x-0 opacity-100 z-10'
//         }`}>
//           <form className="w-4/5 flex flex-col items-center">
//             <h1 className="text-3xl font-bold mb-5 text-gray-800">Sign in</h1>
            
//             {/* Sign In Method Toggle */}
//             <div className="flex bg-gray-100 rounded-lg p-1 mb-4 w-full">
//               <button
//                 type="button"
//                 onClick={() => setSignInMethod('email')}
//                 className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
//                   signInMethod === 'email' 
//                     ? 'bg-white text-[#4361ee] shadow' 
//                     : 'text-gray-600 hover:text-[#4361ee]'
//                 }`}
//               >
//                 <i className="fas fa-envelope mr-2"></i>Email
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setSignInMethod('mobile')}
//                 className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
//                   signInMethod === 'mobile' 
//                     ? 'bg-white text-[#4361ee] shadow' 
//                     : 'text-gray-600 hover:text-[#4361ee]'
//                 }`}
//               >
//                 <i className="fas fa-phone mr-2"></i>Mobile
//               </button>
//             </div>

//             {signInMethod === 'email' ? (
//               <div className="relative w-full my-2.5">
//                 <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//                 <input 
//                   type="email" 
//                   placeholder="Email Address" 
//                   required
//                   className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//                 />
//               </div>
//             ) : (
//               <div className="relative w-full my-2.5">
//                 <i className="fas fa-phone absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//                 <input 
//                   type="tel" 
//                   placeholder="Mobile Number" 
//                   pattern="[0-9]{10}"
//                   required
//                   className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//                 />
//               </div>
//             )}

//             <div className="relative w-full my-2.5">
//               <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//               <input 
//                 type="password" 
//                 placeholder="Password" 
//                 required
//                 className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//               />
//             </div>

//             <div className="flex items-center justify-between w-full my-2.5">
//               <label className="flex items-center text-sm text-gray-600">
//                 <input type="checkbox" className="mr-2" />
//                 Remember me
//               </label>
//               <a href="#" className="text-sm text-gray-600 hover:text-[#4361ee]">
//                 Forgot password?
//               </a>
//             </div>

//             <button className="mt-4 px-10 py-3 rounded-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white font-semibold cursor-pointer transition-transform hover:-translate-y-1 hover:shadow-lg">
//               Sign In
//             </button>

//             <div className="mt-4 text-center">
//               <p className="text-sm text-gray-500">Or sign in with</p>
//               <div className="flex justify-center space-x-4 mt-2">
//                 <button type="button" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
//                   <i className="fab fa-google text-gray-600"></i>
//                 </button>
//                 <button type="button" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
//                   <i className="fab fa-facebook-f text-gray-600"></i>
//                 </button>
//                 <button type="button" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
//                   <i className="fab fa-apple text-gray-600"></i>
//                 </button>
//               </div>
//             </div>
//           </form>
//         </div>

//         {/* Overlay Container */}
//         <div className={`absolute top-0 left-0 md:left-1/2 w-full md:w-1/2 h-full overflow-hidden transition-all duration-700 ease-in-out z-20 ${
//           isSignUpActive ? 'md:-translate-x-full' : 'md:translate-x-0'
//         }`}>
//           <div className={`relative -left-full md:-left-full w-full md:w-[200%] h-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white transition-all duration-700 ease-in-out ${
//             isSignUpActive ? 'md:translate-x-1/2' : 'md:translate-x-0'
//           }`}>
            
//             {/* Overlay Left */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 left-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-100' : 'md:-translate-x-1/5 opacity-0'
//             }`}>
//               <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
//               <p className="mb-8">Already have an account? Sign in with email or mobile</p>
//               <button 
//                 onClick={() => setIsSignUpActive(false)}
//                 className="px-10 py-3 rounded-full border-2 border-white bg-transparent text-white font-semibold cursor-pointer transition-transform hover:-translate-y-1 hover:bg-white hover:text-[#4361ee]"
//               >
//                 Sign In
//               </button>
//             </div>

//             {/* Overlay Right */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 right-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-0' : 'md:translate-x-0 opacity-100'
//             }`}>
//               <h1 className="text-3xl font-bold mb-4">Hello Friend!</h1>
//               <p className="mb-8">Enter your details and start journey with us - register with email or mobile</p>
//               <button 
//                 onClick={() => setIsSignUpActive(true)}
//                 className="px-10 py-3 rounded-full border-2 border-white bg-transparent text-white font-semibold cursor-pointer transition-transform hover:-translate-y-1 hover:bg-white hover:text-[#4361ee]"
//               >
//                 Sign Up
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from 'react';

// const Login = () => {
//   const [isSignUpActive, setIsSignUpActive] = useState(false);
//   const [signInMethod, setSignInMethod] = useState('email'); // 'email' or 'mobile'
//   const [signUpMethod, setSignUpMethod] = useState('email'); // for sign up as well

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex items-center justify-center p-4">
//       <style>{`
//         /* Toggle Switch Styles */
//         .switch {
//           position: relative;
//           display: inline-block;
//           width: 50px;
//           height: 24px;
//           margin: 0 8px;
//         }

//         .switch input {
//           opacity: 0;
//           width: 0;
//           height: 0;
//         }

//         .slider {
//           position: absolute;
//           cursor: pointer;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background-color: #ccc;
//           transition: .3s;
//         }

//         .slider:before {
//           position: absolute;
//           content: "";
//           height: 18px;
//           width: 18px;
//           left: 3px;
//           bottom: 3px;
//           background-color: white;
//           transition: .3s;
//         }

//         input:checked + .slider {
//           background-color: #4361ee;
//         }

//         input:focus + .slider {
//           box-shadow: 0 0 1px #4361ee;
//         }

//         input:checked + .slider:before {
//           transform: translateX(26px);
//         }

//         .slider.round {
//           border-radius: 24px;
//         }

//         .slider.round:before {
//           border-radius: 50%;
//         }

//         .method-container {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 20px;
//           background: #f3f4f6;
//           padding: 8px 16px;
//           border-radius: 40px;
//           width: 100%;
//         }

//         .method-label {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 14px;
//           color: #4b5563;
//         }

//         .method-label.active {
//           color: #4361ee;
//           font-weight: 500;
//         }

//         .method-label i {
//           font-size: 14px;
//         }
//       `}</style>

//       <div className="relative w-full max-w-4xl min-h-[550px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        
//         {/* Sign Up Form */}
//         <div className={`absolute top-0 h-full w-full md:w-1/2 flex justify-center items-center transition-all duration-700 ease-in-out left-0 ${
//           isSignUpActive ? 'md:translate-x-full opacity-100 z-10' : 'md:translate-x-0 opacity-0 z-0'
//         }`}>
//           <form className="w-4/5 flex flex-col items-center">
//             <h1 className="text-3xl font-bold mb-5 text-gray-800">Create Account</h1>
            
//             {/* Sign Up Method Toggle Switch */}
//             <div className="method-container">
//               <span className={`method-label ${signUpMethod === 'email' ? 'active' : ''}`}>
//                 <i className="fas fa-envelope"></i>
//                 Email
//               </span>
              
//               <label className="switch">
//                 <input 
//                   type="checkbox" 
//                   checked={signUpMethod === 'mobile'}
//                   onChange={(e) => setSignUpMethod(e.target.checked ? 'mobile' : 'email')}
//                 />
//                 <span className="slider round"></span>
//               </label>

//               <span className={`method-label ${signUpMethod === 'mobile' ? 'active' : ''}`}>
//                 <i className="fas fa-phone"></i>
//                 Mobile
//               </span>
//             </div>

//             <div className="relative w-full my-2.5">
//               <i className="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//               <input 
//                 type="text" 
//                 placeholder="Full Name" 
//                 required
//                 className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//               />
//             </div>

//             {signUpMethod === 'email' ? (
//               <div className="relative w-full my-2.5">
//                 <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//                 <input 
//                   type="email" 
//                   placeholder="Email Address" 
//                   required
//                   className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//                 />
//               </div>
//             ) : (
//               <div className="relative w-full my-2.5">
//                 <i className="fas fa-phone absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//                 <input 
//                   type="tel" 
//                   placeholder="Mobile Number" 
//                   pattern="[0-9]{10}"
//                   title="Please enter 10 digit mobile number"
//                   required
//                   className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//                 />
//               </div>
//             )}

//             <div className="relative w-full my-2.5">
//               <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//               <input 
//                 type="password" 
//                 placeholder="Password" 
//                 required
//                 className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//               />
//             </div>

//             <button className="mt-4 px-10 py-3 rounded-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white font-semibold cursor-pointer transition-transform hover:-translate-y-1 hover:shadow-lg">
//               Sign Up
//             </button>
//           </form>
//         </div>

//         {/* Sign In Form */}
//         <div className={`absolute top-0 h-full w-full md:w-1/2 flex justify-center items-center transition-all duration-700 ease-in-out left-0 ${
//           isSignUpActive ? 'md:translate-x-full opacity-0 z-0' : 'md:translate-x-0 opacity-100 z-10'
//         }`}>
//           <form className="w-4/5 flex flex-col items-center">
//             <h1 className="text-3xl font-bold mb-5 text-gray-800">Sign in</h1>
            
//             {/* Sign In Method Toggle Switch */}
//             <div className="method-container">
//               <span className={`method-label ${signInMethod === 'email' ? 'active' : ''}`}>
//                 <i className="fas fa-envelope"></i>
//                 Email
//               </span>
              
//               <label className="switch">
//                 <input 
//                   type="checkbox" 
//                   checked={signInMethod === 'mobile'}
//                   onChange={(e) => setSignInMethod(e.target.checked ? 'mobile' : 'email')}
//                 />
//                 <span className="slider round"></span>
//               </label>

//               <span className={`method-label ${signInMethod === 'mobile' ? 'active' : ''}`}>
//                 <i className="fas fa-phone"></i>
//                 Mobile
//               </span>
//             </div>

//             {signInMethod === 'email' ? (
//               <div className="relative w-full my-2.5">
//                 <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//                 <input 
//                   type="email" 
//                   placeholder="Email Address" 
//                   required
//                   className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//                 />
//               </div>
//             ) : (
//               <div className="relative w-full my-2.5">
//                 <i className="fas fa-phone absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//                 <input 
//                   type="tel" 
//                   placeholder="Mobile Number" 
//                   pattern="[0-9]{10}"
//                   title="Please enter 10 digit mobile number"
//                   required
//                   className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//                 />
//               </div>
//             )}

//             <div className="relative w-full my-2.5">
//               <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
//               <input 
//                 type="password" 
//                 placeholder="Password" 
//                 required
//                 className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
//               />
//             </div>

//             <div className="flex items-center justify-between w-full my-2.5">
//               <label className="flex items-center text-sm text-gray-600">
//                 <input type="checkbox" className="mr-2 rounded" />
//                 Remember me
//               </label>
//               <a href="#" className="text-sm text-gray-600 hover:text-[#4361ee]">
//                 Forgot password?
//               </a>
//             </div>

//             <button className="mt-4 px-10 py-3 rounded-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white font-semibold cursor-pointer transition-transform hover:-translate-y-1 hover:shadow-lg">
//               Sign In
//             </button>

//             <div className="mt-4 text-center">
//               <p className="text-sm text-gray-500">Or sign in with</p>
//               <div className="flex justify-center space-x-4 mt-2">
//                 <button type="button" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
//                   <i className="fab fa-google text-gray-600"></i>
//                 </button>
//                 <button type="button" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
//                   <i className="fab fa-facebook-f text-gray-600"></i>
//                 </button>
//                 <button type="button" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
//                   <i className="fab fa-apple text-gray-600"></i>
//                 </button>
//               </div>
//             </div>
//           </form>
//         </div>

//         {/* Overlay Container */}
//         <div className={`absolute top-0 left-0 md:left-1/2 w-full md:w-1/2 h-full overflow-hidden transition-all duration-700 ease-in-out z-20 ${
//           isSignUpActive ? 'md:-translate-x-full' : 'md:translate-x-0'
//         }`}>
//           <div className={`relative -left-full md:-left-full w-full md:w-[200%] h-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white transition-all duration-700 ease-in-out ${
//             isSignUpActive ? 'md:translate-x-1/2' : 'md:translate-x-0'
//           }`}>
            
//             {/* Overlay Left */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 left-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-100' : 'md:-translate-x-1/5 opacity-0'
//             }`}>
//               <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
//               <p className="mb-8">Already have an account? Sign in with email or mobile</p>
//               <button 
//                 onClick={() => setIsSignUpActive(false)}
//                 className="px-10 py-3 rounded-full border-2 border-white bg-transparent text-white font-semibold cursor-pointer transition-transform hover:-translate-y-1 hover:bg-white hover:text-[#4361ee]"
//               >
//                 Sign In
//               </button>
//             </div>

//             {/* Overlay Right */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 right-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-0' : 'md:translate-x-0 opacity-100'
//             }`}>
//               <h1 className="text-3xl font-bold mb-4">Hello Friend!</h1>
//               <p className="mb-8">Enter your details and start journey with us - register with email or mobile</p>
//               <button 
//                 onClick={() => setIsSignUpActive(true)}
//                 className="px-10 py-3 rounded-full border-2 border-white bg-transparent text-white font-semibold cursor-pointer transition-transform hover:-translate-y-1 hover:bg-white hover:text-[#4361ee]"
//               >
//                 Sign Up
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;



// import React, { useState } from 'react';
// import InputField from './common/InputField';
// import Button from './common/Button';
// import ToggleSwitch from './common/ToggleSwitch';
// import FormContainer from './common/FormContainer';

// const Login = () => {
//   const [isSignUpActive, setIsSignUpActive] = useState(false);
//   const [signInMethod, setSignInMethod] = useState('email');
//   const [signUpMethod, setSignUpMethod] = useState('email');

//   // Form state
//   const [signUpData, setSignUpData] = useState({
//     fullName: '',
//     email: '',
//     mobile: '',
//     password: ''
//   });

//   const [signInData, setSignInData] = useState({
//     email: '',
//     mobile: '',
//     password: '',
//     rememberMe: false
//   });

//   const handleSignUpChange = (e) => {
//     setSignUpData({
//       ...signUpData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSignInChange = (e) => {
//     const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
//     setSignInData({
//       ...signInData,
//       [e.target.name]: value
//     });
//   };

//   const handleSignUpSubmit = (e) => {
//     e.preventDefault();
//     console.log('Sign Up Data:', signUpData);
//     // Add your sign up logic here
//   };

//   const handleSignInSubmit = (e) => {
//     e.preventDefault();
//     console.log('Sign In Data:', signInData);
//     // Add your sign in logic here
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex items-center justify-center p-4">
      
//       <div className="relative w-full max-w-4xl min-h-[550px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        
//         {/* Sign Up Form */}
//         <FormContainer 
//           title="Create Account" 
//           isActive={isSignUpActive} 
//           isSignUp={true}
//           onSubmit={handleSignUpSubmit}
//         >
//           <ToggleSwitch
//             leftLabel="Email"
//             rightLabel="Mobile"
//             leftIcon="envelope"
//             rightIcon="phone"
//             checked={signUpMethod === 'mobile'}
//             onChange={setSignUpMethod}
//             leftValue="email"
//             rightValue="mobile"
//           />

//           <InputField
//             type="text"
//             placeholder="Full Name"
//             icon="user"
//             name="fullName"
//             value={signUpData.fullName}
//             onChange={handleSignUpChange}
//             required
//           />

//           {signUpMethod === 'email' ? (
//             <InputField
//               type="email"
//               placeholder="Email Address"
//               icon="envelope"
//               name="email"
//               value={signUpData.email}
//               onChange={handleSignUpChange}
//               required
//             />
//           ) : (
//             <InputField
//               type="tel"
//               placeholder="Mobile Number"
//               icon="phone"
//               name="mobile"
//               value={signUpData.mobile}
//               onChange={handleSignUpChange}
//               pattern="[0-9]{10}"
//               title="Please enter 10 digit mobile number"
//               required
//             />
//           )}

//           <InputField
//             type="password"
//             placeholder="Password"
//             icon="lock"
//             name="password"
//             value={signUpData.password}
//             onChange={handleSignUpChange}
//             required
//           />

//           <Button type="submit" variant="primary">
//             Sign Up
//           </Button>
//         </FormContainer>

//         {/* Sign In Form */}
//         <FormContainer 
//           title="Sign in" 
//           isActive={isSignUpActive} 
//           isSignUp={false}
//           onSubmit={handleSignInSubmit}
//         >
//           <ToggleSwitch
//             leftLabel="Email"
//             rightLabel="Mobile"
//             leftIcon="envelope"
//             rightIcon="phone"
//             checked={signInMethod === 'mobile'}
//             onChange={setSignInMethod}
//             leftValue="email"
//             rightValue="mobile"
//           />

//           {signInMethod === 'email' ? (
//             <InputField
//               type="email"
//               placeholder="Email Address"
//               icon="envelope"
//               name="email"
//               value={signInData.email}
//               onChange={handleSignInChange}
//               required
//             />
//           ) : (
//             <InputField
//               type="tel"
//               placeholder="Mobile Number"
//               icon="phone"
//               name="mobile"
//               value={signInData.mobile}
//               onChange={handleSignInChange}
//               pattern="[0-9]{10}"
//               title="Please enter 10 digit mobile number"
//               required
//             />
//           )}

//           <InputField
//             type="password"
//             placeholder="Password"
//             icon="lock"
//             name="password"
//             value={signInData.password}
//             onChange={handleSignInChange}
//             required
//           />

//           <div className="flex items-center justify-between w-full my-2.5">
//             <label className="flex items-center text-sm text-gray-600">
//               <input 
//                 type="checkbox" 
//                 name="rememberMe"
//                 checked={signInData.rememberMe}
//                 onChange={handleSignInChange}
//                 className="mr-2 rounded" 
//               />
//               Remember me
//             </label>
//             <a href="#" className="text-sm text-gray-600 hover:text-[#4361ee]">
//               Forgot password?
//             </a>
//           </div>

//           <Button type="submit" variant="primary">
//             Sign In
//           </Button>

//           <div className="mt-4 text-center">
//             <p className="text-sm text-gray-500">Or sign in with</p>
//             <div className="flex justify-center space-x-4 mt-2">
//               <Button variant="social">
//                 <i className="fab fa-google"></i>
//               </Button>
//               <Button variant="social">
//                 <i className="fab fa-facebook-f"></i>
//               </Button>
//               <Button variant="social">
//                 <i className="fab fa-apple"></i>
//               </Button>
//             </div>
//           </div>
//         </FormContainer>

//         {/* Overlay Container */}
//         <div className={`absolute top-0 left-0 md:left-1/2 w-full md:w-1/2 h-full overflow-hidden transition-all duration-700 ease-in-out z-20 ${
//           isSignUpActive ? 'md:-translate-x-full' : 'md:translate-x-0'
//         }`}>
//           <div className={`relative -left-full md:-left-full w-full md:w-[200%] h-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white transition-all duration-700 ease-in-out ${
//             isSignUpActive ? 'md:translate-x-1/2' : 'md:translate-x-0'
//           }`}>
            
//             {/* Overlay Left */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 left-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-100' : 'md:-translate-x-1/5 opacity-0'
//             }`}>
//               <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
//               <p className="mb-8">Already have an account? Sign in with email or mobile</p>

//               <Button 
//                 onClick={() => setIsSignUpActive(false)}
//                 variant="ghost"
//               >
//                 Sign In
//               </Button>

              
//             </div>

//             {/* Overlay Right */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 right-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-0' : 'md:translate-x-0 opacity-100'
//             }`}>
//               <h1 className="text-3xl font-bold mb-4">Hello Friend!</h1>
//               <p className="mb-8">Enter your details and start journey with us - register with email or mobile</p>
//               <Button 
//                 onClick={() => setIsSignUpActive(true)}
//                 variant="ghost"
//               >
//                 Sign Up
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>

// <style>{`
//         /* Toggle Switch Styles */
//         .switch {
//           position: relative;
//           display: inline-block;
//           width: 50px;
//           height: 24px;
//           margin: 0 8px;
//         }

//         .switch input {
//           opacity: 0;
//           width: 0;
//           height: 0;
//         }

//         .slider {
//           position: absolute;
//           cursor: pointer;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background-color: #ccc;
//           transition: .3s;
//         }

//         .slider:before {
//           position: absolute;
//           content: "";
//           height: 18px;
//           width: 18px;
//           left: 3px;
//           bottom: 3px;
//           background-color: white;
//           transition: .3s;
//         }

//         input:checked + .slider {
//           background-color: #4361ee;
//         }

//         input:focus + .slider {
//           box-shadow: 0 0 1px #4361ee;
//         }

//         input:checked + .slider:before {
//           transform: translateX(26px);
//         }

//         .slider.round {
//           border-radius: 24px;
//         }

//         .slider.round:before {
//           border-radius: 50%;
//         }

//         .method-container {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 20px;
//           background: #f3f4f6;
//           padding: 8px 16px;
//           border-radius: 40px;
//           width: 100%;
//         }

//         .method-label {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 14px;
//           color: #4b5563;
//         }

//         .method-label.active {
//           color: #4361ee;
//           font-weight: 500;
//         }

//         .method-label i {
//           font-size: 14px;
//         }
//       `}</style>


//     </div>
//   );
// };

// export default Login;

// import React, { useState } from 'react';
// import InputField from './common/InputField';
// import Button from './common/Button';
// import ToggleSwitch from './common/ToggleSwitch';
// import FormContainer from './common/FormContainer';

// const Login = () => {
//   const [isSignUpActive, setIsSignUpActive] = useState(false);
//   const [signInMethod, setSignInMethod] = useState('email');
//   const [signUpMethod, setSignUpMethod] = useState('email');

//   // Form state
//   const [signUpData, setSignUpData] = useState({
//     fullName: '',
//     email: '',
//     mobile: '',
//     password: ''
//   });

//   const [signInData, setSignInData] = useState({
//     email: '',
//     mobile: '',
//     password: '',
//     rememberMe: false
//   });

//   const handleSignUpChange = (e) => {
//     setSignUpData({
//       ...signUpData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSignInChange = (e) => {
//     const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
//     setSignInData({
//       ...signInData,
//       [e.target.name]: value
//     });
//   };

//   const handleSignUpSubmit = (e) => {
//     e.preventDefault();
//     console.log('Sign Up Data:', signUpData);
//     // Add your sign up logic here
//   };

//   const handleSignInSubmit = (e) => {
//     e.preventDefault();
//     console.log('Sign In Data:', signInData);
//     // Add your sign in logic here
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex items-center justify-center p-4">
      
//       <div className="relative w-full max-w-4xl min-h-[550px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        
//         {/* Sign Up Form */}
//         <FormContainer 
//           title="Create Account" 
//           isActive={isSignUpActive} 
//           isSignUp={true}
//           onSubmit={handleSignUpSubmit}
//         >
//           <ToggleSwitch
//             leftLabel="Email"
//             rightLabel="Mobile"
//             leftIcon="envelope"
//             rightIcon="phone"
//             checked={signUpMethod === 'mobile'}
//             onChange={setSignUpMethod}
//             leftValue="email"
//             rightValue="mobile"
//           />

//           <InputField
//             type="text"
//             placeholder="Full Name"
//             icon="user"
//             name="fullName"
//             value={signUpData.fullName}
//             onChange={handleSignUpChange}
//             required
//           />

//           {signUpMethod === 'email' ? (
//             <InputField
//               type="email"
//               placeholder="Email Address"
//               icon="envelope"
//               name="email"
//               value={signUpData.email}
//               onChange={handleSignUpChange}
//               required
//             />
//           ) : (
//             <InputField
//               type="tel"
//               placeholder="Mobile Number"
//               icon="phone"
//               name="mobile"
//               value={signUpData.mobile}
//               onChange={handleSignUpChange}
//               pattern="[0-9]{10}"
//               title="Please enter 10 digit mobile number"
//               required
//             />
//           )}

//           <InputField
//             type="password"
//             placeholder="Password"
//             icon="lock"
//             name="password"
//             value={signUpData.password}
//             onChange={handleSignUpChange}
//             required
//           />

//           <Button type="submit" variant="primary">
//             Sign Up
//           </Button>
//         </FormContainer>

//         {/* Sign In Form */}
//         <FormContainer 
//           title="Sign in" 
//           isActive={isSignUpActive} 
//           isSignUp={false}
//           onSubmit={handleSignInSubmit}
//         >
//           <ToggleSwitch
//             leftLabel="Email"
//             rightLabel="Mobile"
//             leftIcon="envelope"
//             rightIcon="phone"
//             checked={signInMethod === 'mobile'}
//             onChange={setSignInMethod}
//             leftValue="email"
//             rightValue="mobile"
//           />

//           {signInMethod === 'email' ? (
//             <InputField
//               type="email"
//               placeholder="Email Address"
//               icon="envelope"
//               name="email"
//               value={signInData.email}
//               onChange={handleSignInChange}
//               required
//             />
//           ) : (
//             <InputField
//               type="tel"
//               placeholder="Mobile Number"
//               icon="phone"
//               name="mobile"
//               value={signInData.mobile}
//               onChange={handleSignInChange}
//               pattern="[0-9]{10}"
//               title="Please enter 10 digit mobile number"
//               required
//             />
//           )}

//           <InputField
//             type="password"
//             placeholder="Password"
//             icon="lock"
//             name="password"
//             value={signInData.password}
//             onChange={handleSignInChange}
//             required
//           />

//           <div className="flex items-center justify-between w-full my-2.5">
//             <label className="flex items-center text-sm text-gray-600">
//               <input 
//                 type="checkbox" 
//                 name="rememberMe"
//                 checked={signInData.rememberMe}
//                 onChange={handleSignInChange}
//                 className="mr-2 rounded" 
//               />
//               Remember me
//             </label>
//             <a href="#" className="text-sm text-gray-600 hover:text-[#4361ee]">
//               Forgot password?
//             </a>
//           </div>

//           <Button type="submit" variant="primary">
//             Sign In
//           </Button>

//           <div className="mt-4 text-center">
//             <p className="text-sm text-gray-500">Or sign in with</p>
//             <div className="flex justify-center space-x-4 mt-2">
//               <Button variant="social">
//                 <i className="fab fa-google"></i>
//               </Button>
//               <Button variant="social">
//                 <i className="fab fa-facebook-f"></i>
//               </Button>
//               <Button variant="social">
//                 <i className="fab fa-apple"></i>
//               </Button>
//             </div>
//           </div>
//         </FormContainer>

//         {/* Overlay Container */}
//         <div className={`absolute top-0 left-0 md:left-1/2 w-full md:w-1/2 h-full overflow-hidden transition-all duration-700 ease-in-out z-20 ${
//           isSignUpActive ? 'md:-translate-x-full' : 'md:translate-x-0'
//         }`}>
//           <div className={`relative -left-full md:-left-full w-full md:w-[200%] h-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white transition-all duration-700 ease-in-out ${
//             isSignUpActive ? 'md:translate-x-1/2' : 'md:translate-x-0'
//           }`}>
            
//             {/* Overlay Left - Shown when Sign Up is active */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 left-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-100' : 'md:-translate-x-1/5 opacity-0'
//             }`}>
//               <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
//               <p className="mb-4">Already have an account?</p>
              
//               {/* Toggle Switch for Sign In Method */}
//               <div className="bg-white/20 rounded-full p-2 mb-6 w-full max-w-[250px]">
//                 <div className="flex items-center justify-center gap-2">
//                   <span className={`text-sm font-medium transition-colors ${
//                     signInMethod === 'email' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-envelope mr-1"></i>
//                     Email
//                   </span>
                  
//                   <label className="switch">
//                     <input 
//                       type="checkbox" 
//                       checked={signInMethod === 'mobile'}
//                       onChange={(e) => setSignInMethod(e.target.checked ? 'mobile' : 'email')}
//                     />
//                     <span className="slider round bg-white/30"></span>
//                   </label>

//                   <span className={`text-sm font-medium transition-colors ${
//                     signInMethod === 'mobile' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-phone mr-1"></i>
//                     Mobile
//                   </span>
//                 </div>
//               </div>

//               <Button 
//                 onClick={() => setIsSignUpActive(false)}
//                 variant="ghost"
//                 className="mt-2"
//               >
//                 Sign In with {signInMethod === 'email' ? 'Email' : 'Mobile'}
//               </Button>
//             </div>

//             {/* Overlay Right - Shown when Sign In is active */}
//            <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 right-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-0' : 'md:translate-x-0 opacity-100'
//             }`}>
//               <h1 className="text-3xl font-bold mb-4">Hello Friend!</h1>
//               <p className="mb-4">New here?</p>
              
//               {/* Toggle Switch for Sign Up Method */}
//               <div className="bg-white/20 rounded-full p-2 mb-6 w-full max-w-[250px]">
//                 <div className="flex items-center justify-center gap-2">
//                   <span className={`text-sm font-medium transition-colors ${
//                     signUpMethod === 'email' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-envelope mr-1"></i>
//                     Email
//                   </span>
                  
//                   <label className="switch">
//                     <input 
//                       type="checkbox" 
//                       checked={signUpMethod === 'mobile'}
//                       onChange={(e) => setSignUpMethod(e.target.checked ? 'mobile' : 'email')}
//                     />
//                     <span className="slider round bg-white/30"></span>
//                   </label>

//                   <span className={`text-sm font-medium transition-colors ${
//                     signUpMethod === 'mobile' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-phone mr-1"></i>
//                     Mobile
//                   </span>
//                 </div>
//               </div>

//               <p className="mb-6 text-sm opacity-90">
//                 Register with {signUpMethod === 'email' ? 'Email' : 'Mobile Number'}
//               </p>

//               <Button 
//                 onClick={() => setIsSignUpActive(true)}
//                 variant="ghost"
//               >
//                 Sign Up with {signUpMethod === 'email' ? 'Email' : 'Mobile'}
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         /* Toggle Switch Styles */
//         .switch {
//           position: relative;
//           display: inline-block;
//           width: 50px;
//           height: 24px;
//           margin: 0 8px;
//         }

//         .switch input {
//           opacity: 0;
//           width: 0;
//           height: 0;
//         }

//         .slider {
//           position: absolute;
//           cursor: pointer;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background-color: #ccc;
//           transition: .3s;
//         }

//         .slider:before {
//           position: absolute;
//           content: "";
//           height: 18px;
//           width: 18px;
//           left: 3px;
//           bottom: 3px;
//           background-color: white;
//           transition: .3s;
//         }

//         input:checked + .slider {
//           background-color: #4361ee;
//         }

//         input:focus + .slider {
//           box-shadow: 0 0 1px #4361ee;
//         }

//         input:checked + .slider:before {
//           transform: translateX(26px);
//         }

//         .slider.round {
//           border-radius: 24px;
//         }

//         .slider.round:before {
//           border-radius: 50%;
//         }

//         .method-container {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 20px;
//           background: #f3f4f6;
//           padding: 8px 16px;
//           border-radius: 40px;
//           width: 100%;
//         }

//         .method-label {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 14px;
//           color: #4b5563;
//         }

//         .method-label.active {
//           color: #4361ee;
//           font-weight: 500;
//         }

//         .method-label i {
//           font-size: 14px;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from 'react';
// import InputField from './common/InputField';
// import Button from './common/Button';
// import ToggleSwitch from './common/ToggleSwitch';
// import FormContainer from './common/FormContainer';

// const Login = () => {
//   const [isSignUpActive, setIsSignUpActive] = useState(false);
//   const [signInMethod, setSignInMethod] = useState('email');
//   const [signUpMethod, setSignUpMethod] = useState('email');

//   // Form state
//   const [signUpData, setSignUpData] = useState({
//     fullName: '',
//     email: '',
//     mobile: '',
//     password: ''
//   });

//   const [signInData, setSignInData] = useState({
//     email: '',
//     mobile: '',
//     password: '',
//     rememberMe: false
//   });

//   const handleSignUpChange = (e) => {
//     setSignUpData({
//       ...signUpData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSignInChange = (e) => {
//     const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
//     setSignInData({
//       ...signInData,
//       [e.target.name]: value
//     });
//   };

//   const handleSignUpSubmit = (e) => {
//     e.preventDefault();
//     console.log('Sign Up Data:', signUpData);
//     // Add your sign up logic here
//   };

//   const handleSignInSubmit = (e) => {
//     e.preventDefault();
//     console.log('Sign In Data:', signInData);
//     // Add your sign in logic here
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex items-center justify-center p-4">
      
//       <div className="relative w-full max-w-4xl min-h-[550px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        
//         {/* Sign Up Form */}
//         <FormContainer 
//           title="Create Account" 
//           isActive={isSignUpActive} 
//           isSignUp={true}
//           onSubmit={handleSignUpSubmit}
//         >
//           <ToggleSwitch
//             leftLabel="Email"
//             rightLabel="Mobile"
//             leftIcon="envelope"
//             rightIcon="phone"
//             checked={signUpMethod === 'mobile'}
//             onChange={setSignUpMethod}
//             leftValue="email"
//             rightValue="mobile"
//           />

//           <InputField
//             type="text"
//             placeholder="Full Name"
//             icon="user"
//             name="fullName"
//             value={signUpData.fullName}
//             onChange={handleSignUpChange}
//             required
//           />

//           {signUpMethod === 'email' ? (
//             <InputField
//               type="email"
//               placeholder="Email Address"
//               icon="envelope"
//               name="email"
//               value={signUpData.email}
//               onChange={handleSignUpChange}
//               required
//             />
//           ) : (
//             <InputField
//               type="tel"
//               placeholder="Mobile Number"
//               icon="phone"
//               name="mobile"
//               value={signUpData.mobile}
//               onChange={handleSignUpChange}
//               pattern="[0-9]{10}"
//               title="Please enter 10 digit mobile number"
//               required
//             />
//           )}

//           <InputField
//             type="password"
//             placeholder="Password"
//             icon="lock"
//             name="password"
//             value={signUpData.password}
//             onChange={handleSignUpChange}
//             required
//           />

//           <Button type="submit" variant="primary">
//             Sign Up
//           </Button>
//         </FormContainer>

//         {/* Sign In Form */}
//         <FormContainer 
//           title="Sign in" 
//           isActive={isSignUpActive} 
//           isSignUp={false}
//           onSubmit={handleSignInSubmit}
//         >
//           <ToggleSwitch
//             leftLabel="Email"
//             rightLabel="Mobile"
//             leftIcon="envelope"
//             rightIcon="phone"
//             checked={signInMethod === 'mobile'}
//             onChange={setSignInMethod}
//             leftValue="email"
//             rightValue="mobile"
//           />

//           {signInMethod === 'email' ? (
//             <InputField
//               type="email"
//               placeholder="Email Address"
//               icon="envelope"
//               name="email"
//               value={signInData.email}
//               onChange={handleSignInChange}
//               required
//             />
//           ) : (
//             <InputField
//               type="tel"
//               placeholder="Mobile Number"
//               icon="phone"
//               name="mobile"
//               value={signInData.mobile}
//               onChange={handleSignInChange}
//               pattern="[0-9]{10}"
//               title="Please enter 10 digit mobile number"
//               required
//             />
//           )}

//           <InputField
//             type="password"
//             placeholder="Password"
//             icon="lock"
//             name="password"
//             value={signInData.password}
//             onChange={handleSignInChange}
//             required
//           />

//           <div className="flex items-center justify-between w-full my-2.5">
//             <label className="flex items-center text-sm text-gray-600">
//               <input 
//                 type="checkbox" 
//                 name="rememberMe"
//                 checked={signInData.rememberMe}
//                 onChange={handleSignInChange}
//                 className="mr-2 rounded" 
//               />
//               Remember me
//             </label>
//             <a href="#" className="text-sm text-gray-600 hover:text-[#4361ee]">
//               Forgot password?
//             </a>
//           </div>

//           <Button type="submit" variant="primary">
//             Sign In
//           </Button>

//           {/* Register Link - Moved here */}
//           <p className="mt-4 text-sm text-gray-600">
//             New user?{' '}
//             <button
//               onClick={() => setIsSignUpActive(true)}
//               className="text-[#4361ee] font-semibold hover:underline focus:outline-none"
//             >
//               Create an account
//             </button>
//           </p>
//         </FormContainer>

//         {/* Overlay Container */}
//         <div className={`absolute top-0 left-0 md:left-1/2 w-full md:w-1/2 h-full overflow-hidden transition-all duration-700 ease-in-out z-20 ${
//           isSignUpActive ? 'md:-translate-x-full' : 'md:translate-x-0'
//         }`}>
//           <div className={`relative -left-full md:-left-full w-full md:w-[200%] h-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white transition-all duration-700 ease-in-out ${
//             isSignUpActive ? 'md:translate-x-1/2' : 'md:translate-x-0'
//           }`}>
            
//             {/* Overlay Left - Shown when Sign Up is active */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 left-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-100' : 'md:-translate-x-1/5 opacity-0'
//             }`}>
//               <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
//               <p className="mb-4">Already have an account?</p>
              
//               {/* Toggle Switch for Sign In Method */}
//               <div className="bg-white/20 rounded-full p-2 mb-6 w-full max-w-[250px]">
//                 <div className="flex items-center justify-center gap-2">
//                   <span className={`text-sm font-medium transition-colors ${
//                     signInMethod === 'email' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-envelope mr-1"></i>
//                     Email
//                   </span>
                  
//                   <label className="switch">
//                     <input 
//                       type="checkbox" 
//                       checked={signInMethod === 'mobile'}
//                       onChange={(e) => setSignInMethod(e.target.checked ? 'mobile' : 'email')}
//                     />
//                     <span className="slider round bg-white/30"></span>
//                   </label>

//                   <span className={`text-sm font-medium transition-colors ${
//                     signInMethod === 'mobile' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-phone mr-1"></i>
//                     Mobile
//                   </span>
//                 </div>
//               </div>

//               <Button 
//                 onClick={() => setIsSignUpActive(false)}
//                 variant="ghost"
//                 className="mt-2"
//               >
//                 Sign In with {signInMethod === 'email' ? 'Email' : 'Mobile'}
//               </Button>
//             </div>

//             {/* Overlay Right - Shown when Sign In is active - WITH PHOTO */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 right-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-0' : 'md:translate-x-0 opacity-100'
//             }`}>
//               {/* Photo/Illustration */}
//               <div className="mb-6">
//                 <img 
//                   src="https://img.freepik.com/free-vector/mobile-login-concept-illustration_114360-135.jpg" 
//                   alt="Login illustration"
//                   className="w-48 h-48 object-cover rounded-2xl shadow-lg"
//                 />
//               </div>
              
//               <h1 className="text-3xl font-bold mb-4">Hello Friend!</h1>
//               <p className="mb-4">New here?</p>
              
//               {/* Toggle Switch for Sign Up Method */}
//               <div className="bg-white/20 rounded-full p-2 mb-6 w-full max-w-[250px]">
//                 <div className="flex items-center justify-center gap-2">
//                   <span className={`text-sm font-medium transition-colors ${
//                     signUpMethod === 'email' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-envelope mr-1"></i>
//                     Email
//                   </span>
                  
//                   <label className="switch">
//                     <input 
//                       type="checkbox" 
//                       checked={signUpMethod === 'mobile'}
//                       onChange={(e) => setSignUpMethod(e.target.checked ? 'mobile' : 'email')}
//                     />
//                     <span className="slider round bg-white/30"></span>
//                   </label>

//                   <span className={`text-sm font-medium transition-colors ${
//                     signUpMethod === 'mobile' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-phone mr-1"></i>
//                     Mobile
//                   </span>
//                 </div>
//               </div>

//               <p className="mb-6 text-sm opacity-90">
//                 Register with {signUpMethod === 'email' ? 'Email' : 'Mobile Number'}
//               </p>

//               <Button 
//                 onClick={() => setIsSignUpActive(true)}
//                 variant="ghost"
//               >
//                 Sign Up with {signUpMethod === 'email' ? 'Email' : 'Mobile'}
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         /* Toggle Switch Styles */
//         .switch {
//           position: relative;
//           display: inline-block;
//           width: 50px;
//           height: 24px;
//           margin: 0 8px;
//         }

//         .switch input {
//           opacity: 0;
//           width: 0;
//           height: 0;
//         }

//         .slider {
//           position: absolute;
//           cursor: pointer;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background-color: #ccc;
//           transition: .3s;
//         }

//         .slider:before {
//           position: absolute;
//           content: "";
//           height: 18px;
//           width: 18px;
//           left: 3px;
//           bottom: 3px;
//           background-color: white;
//           transition: .3s;
//         }

//         input:checked + .slider {
//           background-color: #4361ee;
//         }

//         input:focus + .slider {
//           box-shadow: 0 0 1px #4361ee;
//         }

//         input:checked + .slider:before {
//           transform: translateX(26px);
//         }

//         .slider.round {
//           border-radius: 24px;
//         }

//         .slider.round:before {
//           border-radius: 50%;
//         }

//         .method-container {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 20px;
//           background: #f3f4f6;
//           padding: 8px 16px;
//           border-radius: 40px;
//           width: 100%;
//         }

//         .method-label {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 14px;
//           color: #4b5563;
//         }

//         .method-label.active {
//           color: #4361ee;
//           font-weight: 500;
//         }

//         .method-label i {
//           font-size: 14px;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Login;



// import React, { useState } from 'react';
// import InputField from './common/InputField';
// import Button from './common/Button';
// import ToggleSwitch from './common/ToggleSwitch';
// import FormContainer from './common/FormContainer';

// const Login = () => {
//   const [isSignUpActive, setIsSignUpActive] = useState(false);
//   const [signInMethod, setSignInMethod] = useState('email');
//   const [signUpMethod, setSignUpMethod] = useState('email');

//   // Form state
//   const [signUpData, setSignUpData] = useState({
//     fullName: '',
//     email: '',
//     mobile: '',
//     password: ''
//   });

//   const [signInData, setSignInData] = useState({
//     email: '',
//     mobile: '',
//     password: '',
//     rememberMe: false
//   });

//   const handleSignUpChange = (e) => {
//     setSignUpData({
//       ...signUpData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSignInChange = (e) => {
//     const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
//     setSignInData({
//       ...signInData,
//       [e.target.name]: value
//     });
//   };

//   const handleSignUpSubmit = (e) => {
//     e.preventDefault();
//     console.log('Sign Up Data:', signUpData);
//     // Add your sign up logic here
//   };

//   const handleSignInSubmit = (e) => {
//     e.preventDefault();
//     console.log('Sign In Data:', signInData);
//     // Add your sign in logic here
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex items-center justify-center p-4">
      
//       <div className="relative w-full max-w-4xl min-h-[550px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        
//         {/* Sign Up Form */}
//         <FormContainer 
//           title="Create Account" 
//           isActive={isSignUpActive} 
//           isSignUp={true}
//           onSubmit={handleSignUpSubmit}
//         >
//           <ToggleSwitch
//             leftLabel="Email"
//             rightLabel="Mobile"
//             leftIcon="envelope"
//             rightIcon="phone"
//             checked={signUpMethod === 'mobile'}
//             onChange={setSignUpMethod}
//             leftValue="email"
//             rightValue="mobile"
//           />

//           <InputField
//             type="text"
//             placeholder="Full Name"
//             icon="user"
//             name="fullName"
//             value={signUpData.fullName}
//             onChange={handleSignUpChange}
//             required
//           />

//           {signUpMethod === 'email' ? (
//             <InputField
//               type="email"
//               placeholder="Email Address"
//               icon="envelope"
//               name="email"
//               value={signUpData.email}
//               onChange={handleSignUpChange}
//               required
//             />
//           ) : (
//             <InputField
//               type="tel"
//               placeholder="Mobile Number"
//               icon="phone"
//               name="mobile"
//               value={signUpData.mobile}
//               onChange={handleSignUpChange}
//               pattern="[0-9]{10}"
//               title="Please enter 10 digit mobile number"
//               required
//             />
//           )}

//           <InputField
//             type="password"
//             placeholder="Password"
//             icon="lock"
//             name="password"
//             value={signUpData.password}
//             onChange={handleSignUpChange}
//             required
//           />

//           <Button type="submit" variant="primary">
//             Sign Up
//           </Button>
//         </FormContainer>

//         {/* Sign In Form */}
//         <FormContainer 
//           title="Sign in" 
//           isActive={isSignUpActive} 
//           isSignUp={false}
//           onSubmit={handleSignInSubmit}
//         >
//           <ToggleSwitch
//             leftLabel="Email"
//             rightLabel="Mobile"
//             leftIcon="envelope"
//             rightIcon="phone"
//             checked={signInMethod === 'mobile'}
//             onChange={setSignInMethod}
//             leftValue="email"
//             rightValue="mobile"
//           />

//           {signInMethod === 'email' ? (
//             <InputField
//               type="email"
//               placeholder="Email Address"
//               icon="envelope"
//               name="email"
//               value={signInData.email}
//               onChange={handleSignInChange}
//               required
//             />
//           ) : (
//             <InputField
//               type="tel"
//               placeholder="Mobile Number"
//               icon="phone"
//               name="mobile"
//               value={signInData.mobile}
//               onChange={handleSignInChange}
//               pattern="[0-9]{10}"
//               title="Please enter 10 digit mobile number"
//               required
//             />
//           )}

//           <InputField
//             type="password"
//             placeholder="Password"
//             icon="lock"
//             name="password"
//             value={signInData.password}
//             onChange={handleSignInChange}
//             required
//           />

//           <div className="flex items-center justify-between w-full my-2.5">
//             <label className="flex items-center text-sm text-gray-600">
//               <input 
//                 type="checkbox" 
//                 name="rememberMe"
//                 checked={signInData.rememberMe}
//                 onChange={handleSignInChange}
//                 className="mr-2 rounded" 
//               />
//               Remember me
//             </label>
//             <a href="#" className="text-sm text-gray-600 hover:text-[#4361ee]">
//               Forgot password?
//             </a>
//           </div>

//           <Button type="submit" variant="primary">
//             Sign In
//           </Button>

//           {/* Register Link for New Users */}
//           <p className="mt-4 text-sm text-gray-600">
//             New user?{' '}
//             <button
//               type="button"
//               onClick={() => setIsSignUpActive(true)}
//               className="text-[#4361ee] font-semibold hover:underline focus:outline-none"
//             >
//               Register here
//             </button>
//           </p>
//         </FormContainer>

//         {/* Overlay Container */}
//         <div className={`absolute top-0 left-0 md:left-1/2 w-full md:w-1/2 h-full overflow-hidden transition-all duration-700 ease-in-out z-20 ${
//           isSignUpActive ? 'md:-translate-x-full' : 'md:translate-x-0'
//         }`}>
//           <div className={`relative -left-full md:-left-full w-full md:w-[200%] h-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white transition-all duration-700 ease-in-out ${
//             isSignUpActive ? 'md:translate-x-1/2' : 'md:translate-x-0'
//           }`}>
            
//             {/* Overlay Left - Shown when Sign Up is active */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 left-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-100' : 'md:-translate-x-1/5 opacity-0'
//             }`}>
//               <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
//               <p className="mb-4">Already have an account?</p>
              
//               {/* Toggle Switch for Sign In Method */}
//               <div className="bg-white/20 rounded-full p-2 mb-6 w-full max-w-[250px]">
//                 <div className="flex items-center justify-center gap-2">
//                   <span className={`text-sm font-medium transition-colors ${
//                     signInMethod === 'email' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-envelope mr-1"></i>
//                     Email
//                   </span>
                  
//                   <label className="switch">
//                     <input 
//                       type="checkbox" 
//                       checked={signInMethod === 'mobile'}
//                       onChange={(e) => setSignInMethod(e.target.checked ? 'mobile' : 'email')}
//                     />
//                     <span className="slider round bg-white/30"></span>
//                   </label>

//                   <span className={`text-sm font-medium transition-colors ${
//                     signInMethod === 'mobile' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-phone mr-1"></i>
//                     Mobile
//                   </span>
//                 </div>
//               </div>

//               <Button 
//                 onClick={() => setIsSignUpActive(false)}
//                 variant="ghost"
//                 className="mt-2"
//               >
//                 Sign In with {signInMethod === 'email' ? 'Email' : 'Mobile'}
//               </Button>
//             </div>

//             {/* Overlay Right - Shown when Sign In is active - NOW WITH IMAGE ONLY */}
//             <div className={`absolute w-full md:w-1/2 h-full transition-all duration-700 ease-in-out top-0 right-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-0' : 'md:translate-x-0 opacity-100'
//             }`}>
//               {/* Image Container */}
//               <div className="w-full h-full">
//                 <img 
//                   src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
//                   alt="Abstract gradient background"
//                   className="w-full h-full object-cover"
//                 />
//                 {/* Optional overlay to make text readable if needed */}
//                 <div className="absolute inset-0 bg-gradient-to-r from-[#4361ee]/30 to-[#3a0ca3]/30"></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         /* Toggle Switch Styles */
//         .switch {
//           position: relative;
//           display: inline-block;
//           width: 50px;
//           height: 24px;
//           margin: 0 8px;
//         }

//         .switch input {
//           opacity: 0;
//           width: 0;
//           height: 0;
//         }

//         .slider {
//           position: absolute;
//           cursor: pointer;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background-color: #ccc;
//           transition: .3s;
//         }

//         .slider:before {
//           position: absolute;
//           content: "";
//           height: 18px;
//           width: 18px;
//           left: 3px;
//           bottom: 3px;
//           background-color: white;
//           transition: .3s;
//         }

//         input:checked + .slider {
//           background-color: #4361ee;
//         }

//         input:focus + .slider {
//           box-shadow: 0 0 1px #4361ee;
//         }

//         input:checked + .slider:before {
//           transform: translateX(26px);
//         }

//         .slider.round {
//           border-radius: 24px;
//         }

//         .slider.round:before {
//           border-radius: 50%;
//         }

//         .method-container {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 20px;
//           background: #f3f4f6;
//           padding: 8px 16px;
//           border-radius: 40px;
//           width: 100%;
//         }

//         .method-label {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 14px;
//           color: #4b5563;
//         }

//         .method-label.active {
//           color: #4361ee;
//           font-weight: 500;
//         }

//         .method-label i {
//           font-size: 14px;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from 'react';
// import InputField from './common/InputField';
// import Button from './common/Button';
// import ToggleSwitch from './common/ToggleSwitch';
// import FormContainer from './common/FormContainer';

// const Login = () => {
//   const [isSignUpActive, setIsSignUpActive] = useState(false);
//   const [signInMethod, setSignInMethod] = useState('email');
//   const [signUpMethod, setSignUpMethod] = useState('email');

//   // Form state
//   const [signUpData, setSignUpData] = useState({
//     fullName: '',
//     email: '',
//     mobile: '',
//     password: ''
//   });

//   const [signInData, setSignInData] = useState({
//     email: '',
//     mobile: '',
//     password: '',
//     rememberMe: false
//   });

//   const handleSignUpChange = (e) => {
//     setSignUpData({
//       ...signUpData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSignInChange = (e) => {
//     const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
//     setSignInData({
//       ...signInData,
//       [e.target.name]: value
//     });
//   };

//   const handleSignUpSubmit = (e) => {
//     e.preventDefault();
//     console.log('Sign Up Data:', signUpData);
//     // Add your sign up logic here
//   };

//   const handleSignInSubmit = (e) => {
//     e.preventDefault();
//     console.log('Sign In Data:', signInData);
//     // Add your sign in logic here
//   };

//   // Pezzi Softech Logo SVG Component
//   const PezziLogo = () => (
//     <svg width="180" height="60" viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" className="mb-6">
//       <rect width="600" height="200" fill="transparent"/>
//       <g transform="translate(60,60)">
//         <circle cx="50" cy="40" r="35" fill="#2563EB"/>
//         <circle cx="90" cy="40" r="30" fill="#2563EB"/>
//         <circle cx="70" cy="20" r="30" fill="#2563EB"/>
//         <rect x="40" y="40" width="80" height="35" fill="#2563EB"/>
        
//         {/* Tech circuit lines */}
//         <line x1="55" y1="50" x2="85" y2="50" stroke="#ffffff" strokeWidth="4"/>
//         <circle cx="55" cy="50" r="5" fill="#ffffff"/>
//         <circle cx="85" cy="50" r="5" fill="#ffffff"/>
//       </g>

//       <text x="200" y="100" fontFamily="Arial, Helvetica, sans-serif" fontSize="48" fontWeight="bold" fill="#111827">
//         Pezzi
//       </text>

//       <text x="200" y="140" fontFamily="Arial, Helvetica, sans-serif" fontSize="28" fill="#374151">
//         Softech India LLP
//       </text>

//       <text x="200" y="170" fontFamily="Arial, Helvetica, sans-serif" fontSize="18" fill="#6B7280">
//         Cloud Payroll & Attendance Solutions
//       </text>
//     </svg>
//   );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex items-center justify-center p-4">
      
//       <div className="relative w-full max-w-4xl min-h-[550px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        
//         {/* Sign Up Form */}
//         <FormContainer 
//           title="Create Account" 
//           isActive={isSignUpActive} 
//           isSignUp={true}
//           onSubmit={handleSignUpSubmit}
//         >
//           <ToggleSwitch
//             leftLabel="Email"
//             rightLabel="Mobile"
//             leftIcon="envelope"
//             rightIcon="phone"
//             checked={signUpMethod === 'mobile'}
//             onChange={setSignUpMethod}
//             leftValue="email"
//             rightValue="mobile"
//           />

//           <InputField
//             type="text"
//             placeholder="Full Name"
//             icon="user"
//             name="fullName"
//             value={signUpData.fullName}
//             onChange={handleSignUpChange}
//             required
//           />

//           {signUpMethod === 'email' ? (
//             <InputField
//               type="email"
//               placeholder="Email Address"
//               icon="envelope"
//               name="email"
//               value={signUpData.email}
//               onChange={handleSignUpChange}
//               required
//             />
//           ) : (
//             <InputField
//               type="tel"
//               placeholder="Mobile Number"
//               icon="phone"
//               name="mobile"
//               value={signUpData.mobile}
//               onChange={handleSignUpChange}
//               pattern="[0-9]{10}"
//               title="Please enter 10 digit mobile number"
//               required
//             />
//           )}

//           <InputField
//             type="password"
//             placeholder="Password"
//             icon="lock"
//             name="password"
//             value={signUpData.password}
//             onChange={handleSignUpChange}
//             required
//           />

//           <Button type="submit" variant="primary">
//             Sign Up
//           </Button>
//         </FormContainer>

//         {/* Sign In Form */}
//         <FormContainer 
//           title="Sign in" 
//           isActive={isSignUpActive} 
//           isSignUp={false}
//           onSubmit={handleSignInSubmit}
//         >
//           {/* Add Logo at the top of Sign In form */}
//           {/* <div className="flex justify-center mb-2">
//             <PezziLogo />
//           </div> */}

//           <ToggleSwitch
//             leftLabel="Email"
//             rightLabel="Mobile"
//             leftIcon="envelope"
//             rightIcon="phone"
//             checked={signInMethod === 'mobile'}
//             onChange={setSignInMethod}
//             leftValue="email"
//             rightValue="mobile"
//           />

//           {signInMethod === 'email' ? (
//             <InputField
//               type="email"
//               placeholder="Email Address"
//               icon="envelope"
//               name="email"
//               value={signInData.email}
//               onChange={handleSignInChange}
//               required
//             />
//           ) : (
//             <InputField
//               type="tel"
//               placeholder="Mobile Number"
//               icon="phone"
//               name="mobile"
//               value={signInData.mobile}
//               onChange={handleSignInChange}
//               pattern="[0-9]{10}"
//               title="Please enter 10 digit mobile number"
//               required
//             />
//           )}

//           <InputField
//             type="password"
//             placeholder="Password"
//             icon="lock"
//             name="password"
//             value={signInData.password}
//             onChange={handleSignInChange}
//             required
//           />

//           <div className="flex items-center justify-between w-full my-2.5">
//             <label className="flex items-center text-sm text-gray-600">
//               <input 
//                 type="checkbox" 
//                 name="rememberMe"
//                 checked={signInData.rememberMe}
//                 onChange={handleSignInChange}
//                 className="mr-2 rounded" 
//               />
//               Remember me
//             </label>
//             <a href="#" className="text-sm text-gray-600 hover:text-[#4361ee]">
//               Forgot password?
//             </a>
//           </div>

//           <Button type="submit" variant="primary">
//             Sign In
//           </Button>

//           {/* Register Link for New Users */}
//           <p className="mt-4 text-sm text-gray-600">
//             New user?{' '}
//             <button
//               type="button"
//               onClick={() => setIsSignUpActive(true)}
//               className="text-[#4361ee] font-semibold hover:underline focus:outline-none"
//             >
//               Register here
//             </button>
//           </p>
//         </FormContainer>

//         {/* Overlay Container */}
//         <div className={`absolute top-0 left-0 md:left-1/2 w-full md:w-1/2 h-full overflow-hidden transition-all duration-700 ease-in-out z-20 ${
//           isSignUpActive ? 'md:-translate-x-full' : 'md:translate-x-0'
//         }`}>
//           <div className={`relative -left-full md:-left-full w-full md:w-[200%] h-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white transition-all duration-700 ease-in-out ${
//             isSignUpActive ? 'md:translate-x-1/2' : 'md:translate-x-0'
//           }`}>
            
//             {/* Overlay Left - Shown when Sign Up is active */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 left-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-100' : 'md:-translate-x-1/5 opacity-0'
//             }`}>
//               <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
//               <p className="mb-4">Already have an account?</p>
              
//               {/* Toggle Switch for Sign In Method */}
//               <div className="bg-white/20 rounded-full p-2 mb-6 w-full max-w-[250px]">
//                 <div className="flex items-center justify-center gap-2">
//                   <span className={`text-sm font-medium transition-colors ${
//                     signInMethod === 'email' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-envelope mr-1"></i>
//                     Email
//                   </span>
                  
//                   <label className="switch">
//                     <input 
//                       type="checkbox" 
//                       checked={signInMethod === 'mobile'}
//                       onChange={(e) => setSignInMethod(e.target.checked ? 'mobile' : 'email')}
//                     />
//                     <span className="slider round bg-white/30"></span>
//                   </label>

//                   <span className={`text-sm font-medium transition-colors ${
//                     signInMethod === 'mobile' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-phone mr-1"></i>
//                     Mobile
//                   </span>
//                 </div>
//               </div>

//               <Button 
//                 onClick={() => setIsSignUpActive(false)}
//                 variant="ghost"
//                 className="mt-2"
//               >
//                 Sign In with {signInMethod === 'email' ? 'Email' : 'Mobile'}
//               </Button>
//             </div>

//             {/* Overlay Right - Shown when Sign In is active - WITH PEZZI LOGO */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center p-8 transition-all duration-700 ease-in-out top-0 right-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-0' : 'md:translate-x-0 opacity-100'
//             }`}>
//               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-md">
//                 <svg width="100%" height="auto" viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg">
//                   <rect width="600" height="200" fill="transparent"/>
//                   <g transform="translate(60,60)">
//                     <circle cx="50" cy="40" r="35" fill="#ffffff"/>
//                     <circle cx="90" cy="40" r="30" fill="#ffffff"/>
//                     <circle cx="70" cy="20" r="30" fill="#ffffff"/>
//                     <rect x="40" y="40" width="80" height="35" fill="#ffffff"/>
                    
//                     {/* Tech circuit lines */}
//                     <line x1="55" y1="50" x2="85" y2="50" stroke="#4361ee" strokeWidth="4"/>
//                     <circle cx="55" cy="50" r="5" fill="#4361ee"/>
//                     <circle cx="85" cy="50" r="5" fill="#4361ee"/>
//                   </g>

//                   <text x="200" y="100" fontFamily="Arial, Helvetica, sans-serif" fontSize="48" fontWeight="bold" fill="#ffffff">
//                     Pezzi
//                   </text>

//                   <text x="200" y="140" fontFamily="Arial, Helvetica, sans-serif" fontSize="28" fill="#ffffff" opacity="0.9">
//                     Softech India LLP
//                   </text>

//                   <text x="200" y="170" fontFamily="Arial, Helvetica, sans-serif" fontSize="18" fill="#ffffff" opacity="0.8">
//                     Cloud Payroll & Attendance Solutions
//                   </text>
//                 </svg>
                
//                 {/* <p className="text-white/90 text-center mt-6 text-lg">
//                   Your trusted partner for<br/>Payroll & Attendance Management
//                 </p> */}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         /* Toggle Switch Styles */
//         .switch {
//           position: relative;
//           display: inline-block;
//           width: 50px;
//           height: 24px;
//           margin: 0 8px;
//         }

//         .switch input {
//           opacity: 0;
//           width: 0;
//           height: 0;
//         }

//         .slider {
//           position: absolute;
//           cursor: pointer;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background-color: #ccc;
//           transition: .3s;
//         }

//         .slider:before {
//           position: absolute;
//           content: "";
//           height: 18px;
//           width: 18px;
//           left: 3px;
//           bottom: 3px;
//           background-color: white;
//           transition: .3s;
//         }

//         input:checked + .slider {
//           background-color: #4361ee;
//         }

//         input:focus + .slider {
//           box-shadow: 0 0 1px #4361ee;
//         }

//         input:checked + .slider:before {
//           transform: translateX(26px);
//         }

//         .slider.round {
//           border-radius: 24px;
//         }

//         .slider.round:before {
//           border-radius: 50%;
//         }

//         .method-container {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 20px;
//           background: #f3f4f6;
//           padding: 8px 16px;
//           border-radius: 40px;
//           width: 100%;
//         }

//         .method-label {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 14px;
//           color: #4b5563;
//         }

//         .method-label.active {
//           color: #4361ee;
//           font-weight: 500;
//         }

//         .method-label i {
//           font-size: 14px;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from 'react';
// import InputField from './common/InputField';
// import Button from './common/Button';
// import ToggleSwitch from './common/ToggleSwitch';
// import FormContainer from './common/FormContainer';

// const Login = () => {
//   const [isSignUpActive, setIsSignUpActive] = useState(false);
//   const [signInMethod, setSignInMethod] = useState('email');
//   const [signUpMethod, setSignUpMethod] = useState('email');

//   // Form state
//   const [signUpData, setSignUpData] = useState({
//     fullName: '',
//     email: '',
//     mobile: '',
//     password: ''
//   });

//   const [signInData, setSignInData] = useState({
//     email: '',
//     mobile: '',
//     password: '',
//     rememberMe: false
//   });

//   const handleSignUpChange = (e) => {
//     setSignUpData({
//       ...signUpData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSignInChange = (e) => {
//     const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
//     setSignInData({
//       ...signInData,
//       [e.target.name]: value
//     });
//   };

//   const handleSignUpSubmit = (e) => {
//     e.preventDefault();
//     console.log('Sign Up Data:', signUpData);
//     // Add your sign up logic here
//   };

//   const handleSignInSubmit = (e) => {
//     e.preventDefault();
//     console.log('Sign In Data:', signInData);
//     // Add your sign in logic here
//   };

//   // Pezzi Softech Logo SVG Component - Fixed version without "auto" height
//   const PezziLogo = ({ isWhite = false, isMobile = false }) => {
//     const primaryColor = isWhite ? '#ffffff' : '#2563EB';
//     const textColor = isWhite ? '#ffffff' : '#111827';
//     const subTextColor = isWhite ? '#ffffff' : '#374151';
//     const taglineColor = isWhite ? '#ffffff' : '#6B7280';
    
//     // Adjust sizes for mobile
//     const iconSize = isMobile ? 25 : 35;
//     const iconSize2 = isMobile ? 20 : 30;
//     const rectWidth = isMobile ? 60 : 80;
//     const rectHeight = isMobile ? 25 : 35;
//     const titleSize = isMobile ? 28 : 48;
//     const subTitleSize = isMobile ? 16 : 28;
//     const taglineSize = 18;
//     const translateX = isMobile ? 40 : 60;
    
//     return (
//       <svg 
//         width="100%" 
//         height={isMobile ? "40" : "60"} 
//         viewBox="0 0 600 200" 
//         xmlns="http://www.w3.org/2000/svg"
//         style={{ maxWidth: '100%' }}
//       >
//         <rect width="600" height="200" fill="transparent"/>
//         <g transform={`translate(${translateX},60)`}>
//           <circle cx="50" cy="40" r={iconSize} fill={primaryColor}/>
//           <circle cx="90" cy="40" r={iconSize2} fill={primaryColor}/>
//           <circle cx="70" cy="20" r={iconSize2} fill={primaryColor}/>
//           <rect x="40" y="40" width={rectWidth} height={rectHeight} fill={primaryColor}/>
          
//           {/* Tech circuit lines */}
//           <line 
//             x1="55" y1="50" x2="85" y2="50" 
//             stroke={isWhite ? "#4361ee" : "#ffffff"} 
//             strokeWidth={isMobile ? "3" : "4"}
//           />
//           <circle cx="55" cy="50" r={isMobile ? "3" : "5"} fill={isWhite ? "#4361ee" : "#ffffff"}/>
//           <circle cx="85" cy="50" r={isMobile ? "3" : "5"} fill={isWhite ? "#4361ee" : "#ffffff"}/>
//         </g>

//         <text 
//           x={isMobile ? "140" : "200"} 
//           y={isMobile ? "80" : "100"} 
//           fontFamily="Arial, Helvetica, sans-serif" 
//           fontSize={titleSize} 
//           fontWeight="bold" 
//           fill={textColor}
//         >
//           Pezzi
//         </text>

//         <text 
//           x={isMobile ? "140" : "200"} 
//           y={isMobile ? "110" : "140"} 
//           fontFamily="Arial, Helvetica, sans-serif" 
//           fontSize={subTitleSize} 
//           fill={subTextColor}
//         >
//           {isMobile ? "Softech" : "Softech India LLP"}
//         </text>

//         {!isMobile && (
//           <text 
//             x="200" 
//             y="170" 
//             fontFamily="Arial, Helvetica, sans-serif" 
//             fontSize={taglineSize} 
//             fill={taglineColor}
//           >
//             Cloud Payroll & Attendance Solutions
//           </text>
//         )}
//       </svg>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex items-center justify-center p-2 sm:p-4">
      
//       <div className="relative w-full max-w-4xl min-h-[500px] sm:min-h-[550px] bg-white rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden">
        
//         {/* Sign Up Form - Full width on mobile */}
//         <div className={`
//           absolute top-0 h-full w-full md:w-1/2 flex justify-center items-center
//           transition-all duration-700 ease-in-out left-0
//           ${isSignUpActive ? 'translate-x-0 opacity-100 z-10 md:translate-x-full' : 'translate-x-0 opacity-0 z-0 md:translate-x-0'}
//         `}>
//           <form className="w-11/12 sm:w-4/5 flex flex-col items-center" onSubmit={handleSignUpSubmit}>
//             <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-5 text-gray-800">Create Account</h1>
            
//             <ToggleSwitch
//               leftLabel="Email"
//               rightLabel="Mobile"
//               leftIcon="envelope"
//               rightIcon="phone"
//               checked={signUpMethod === 'mobile'}
//               onChange={setSignUpMethod}
//               leftValue="email"
//               rightValue="mobile"
//             />

//             <InputField
//               type="text"
//               placeholder="Full Name"
//               icon="user"
//               name="fullName"
//               value={signUpData.fullName}
//               onChange={handleSignUpChange}
//               required
//             />

//             {signUpMethod === 'email' ? (
//               <InputField
//                 type="email"
//                 placeholder="Email Address"
//                 icon="envelope"
//                 name="email"
//                 value={signUpData.email}
//                 onChange={handleSignUpChange}
//                 required
//               />
//             ) : (
//               <InputField
//                 type="tel"
//                 placeholder="Mobile Number"
//                 icon="phone"
//                 name="mobile"
//                 value={signUpData.mobile}
//                 onChange={handleSignUpChange}
//                 pattern="[0-9]{10}"
//                 title="Please enter 10 digit mobile number"
//                 required
//               />
//             )}

//             <InputField
//               type="password"
//               placeholder="Password"
//               icon="lock"
//               name="password"
//               value={signUpData.password}
//               onChange={handleSignUpChange}
//               required
//             />

//             <Button type="submit" variant="primary">
//               Sign Up
//             </Button>

//             {/* Mobile-only switch to Sign In */}
//             <p className="mt-4 text-sm text-gray-600 md:hidden">
//               Already have an account?{' '}
//               <button
//                 type="button"
//                 onClick={() => setIsSignUpActive(false)}
//                 className="text-[#4361ee] font-semibold hover:underline focus:outline-none"
//               >
//                 Sign In
//               </button>
//             </p>
//           </form>
//         </div>

//         {/* Sign In Form - Full width on mobile */}
//         <div className={`
//           absolute top-0 h-full w-full md:w-1/2 flex justify-center items-center
//           transition-all duration-700 ease-in-out left-0
//           ${isSignUpActive ? 'translate-x-0 opacity-0 z-0 md:translate-x-full' : 'translate-x-0 opacity-100 z-10 md:translate-x-0'}
//         `}>
//           <form className="w-11/12 sm:w-4/5 flex flex-col items-center" onSubmit={handleSignInSubmit}>
//         <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-5 text-gray-800">Sign In</h1>

//             <ToggleSwitch
//               leftLabel="Email"
//               rightLabel="Mobile"
//               leftIcon="envelope"
//               rightIcon="phone"
//               checked={signInMethod === 'mobile'}
//               onChange={setSignInMethod}
//               leftValue="email"
//               rightValue="mobile"
//             />

//             {signInMethod === 'email' ? (
//               <InputField
//                 type="email"
//                 placeholder="Email Address"
//                 icon="envelope"
//                 name="email"
//                 value={signInData.email}
//                 onChange={handleSignInChange}
//                 required
//               />
//             ) : (
//               <InputField
//                 type="tel"
//                 placeholder="Mobile Number"
//                 icon="phone"
//                 name="mobile"
//                 value={signInData.mobile}
//                 onChange={handleSignInChange}
//                 pattern="[0-9]{10}"
//                 title="Please enter 10 digit mobile number"
//                 required
//               />
//             )}

//             <InputField
//               type="password"
//               placeholder="Password"
//               icon="lock"
//               name="password"
//               value={signInData.password}
//               onChange={handleSignInChange}
//               required
//             />

        
// <div className="flex items-center justify-between w-full my-2.5">
//   <label className="flex items-center text-xs sm:text-sm text-gray-600 whitespace-nowrap">
//     <input 
//       type="checkbox" 
//       name="rememberMe"
//       checked={signInData.rememberMe}
//       onChange={handleSignInChange}
//       className="mr-2 rounded" 
//     />
//     Remember me
//   </label>
//   <a href="#" className="text-xs sm:text-sm text-gray-600 hover:text-[#4361ee] whitespace-nowrap ml-2">
//     Forgot password?
//   </a>
// </div>

//             <Button type="submit" variant="primary">
//               Sign In
//             </Button>

//             {/* Register Link for New Users */}
//             <p className="mt-4 text-xs sm:text-sm text-gray-600">
//               New user?{' '}
//               <button
//                 type="button"
//                 onClick={() => setIsSignUpActive(true)}
//                 className="text-[#4361ee] font-semibold hover:underline focus:outline-none"
//               >
//                 Register here
//               </button>
//             </p>
//           </form>
//         </div>

//         {/* Overlay Container - Hidden on mobile, visible on md screens and up */}
//         <div className={`hidden md:block absolute top-0 left-0 md:left-1/2 w-full md:w-1/2 h-full overflow-hidden transition-all duration-700 ease-in-out z-20 ${
//           isSignUpActive ? 'md:-translate-x-full' : 'md:translate-x-0'
//         }`}>
//           <div className={`relative -left-full md:-left-full w-full md:w-[200%] h-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white transition-all duration-700 ease-in-out ${
//             isSignUpActive ? 'md:translate-x-1/2' : 'md:translate-x-0'
//           }`}>
            
//             {/* Overlay Left - Shown when Sign Up is active */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 left-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-100' : 'md:-translate-x-1/5 opacity-0'
//             }`}>
//               <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
//               <p className="mb-4">Already have an account?</p>
              
//               {/* Toggle Switch for Sign In Method */}
//               <div className="bg-white/20 rounded-full p-2 mb-6 w-full max-w-[250px]">
//                 <div className="flex items-center justify-center gap-2">
//                   <span className={`text-sm font-medium transition-colors ${
//                     signInMethod === 'email' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-envelope mr-1"></i>
//                     Email
//                   </span>
                  
//                   <label className="switch">
//                     <input 
//                       type="checkbox" 
//                       checked={signInMethod === 'mobile'}
//                       onChange={(e) => setSignInMethod(e.target.checked ? 'mobile' : 'email')}
//                     />
//                     <span className="slider round bg-white/30"></span>
//                   </label>

//                   <span className={`text-sm font-medium transition-colors ${
//                     signInMethod === 'mobile' ? 'text-white' : 'text-white/60'
//                   }`}>
//                     <i className="fas fa-phone mr-1"></i>
//                     Mobile
//                   </span>
//                 </div>
//               </div>

//               <Button 
//                 onClick={() => setIsSignUpActive(false)}
//                 variant="ghost"
//                 className="mt-2"
//               >
//                 Sign In with {signInMethod === 'email' ? 'Email' : 'Mobile'}
//               </Button>
//             </div>

//             {/* Overlay Right - Shown when Sign In is active - WITH PEZZI LOGO */}
//             <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center p-8 transition-all duration-700 ease-in-out top-0 right-0 ${
//               isSignUpActive ? 'md:translate-x-0 opacity-0' : 'md:translate-x-0 opacity-100'
//             }`}>
//               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-md w-full">
//                 <div className="hidden sm:block">
//                   <PezziLogo isWhite={true} isMobile={false} />
//                 </div>
//                 <div className="block sm:hidden">
//                   <PezziLogo isWhite={true} isMobile={true} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         /* Toggle Switch Styles */
//         .switch {
//           position: relative;
//           display: inline-block;
//           width: 46px;
//           height: 22px;
//           margin: 0 4px;
//         }

//         @media (min-width: 768px) {
//           .switch {
//             width: 50px;
//             height: 24px;
//             margin: 0 8px;
//           }
//         }

//         .switch input {
//           opacity: 0;
//           width: 0;
//           height: 0;
//           z-index: 10;
//           position: relative;
//           cursor: pointer;
//         }

//         .slider {
//           position: absolute;
//           cursor: pointer;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background-color: #ccc;
//           transition: .3s;
//         }

//         .slider:before {
//           position: absolute;
//           content: "";
//           height: 16px;
//           width: 16px;
//           left: 3px;
//           bottom: 3px;
//           background-color: white;
//           transition: .3s;
//         }

//         @media (min-width: 768px) {
//           .slider:before {
//             height: 18px;
//             width: 18px;
//           }
//         }

//         input:checked + .slider {
//           background-color: #4361ee;
//         }

//         input:focus + .slider {
//           box-shadow: 0 0 1px #4361ee;
//         }

//         input:checked + .slider:before {
//           transform: translateX(24px);
//         }

//         @media (min-width: 768px) {
//           input:checked + .slider:before {
//             transform: translateX(26px);
//           }
//         }

//         .slider.round {
//           border-radius: 24px;
//         }

//         .slider.round:before {
//           border-radius: 50%;
//         }

//         .method-container {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 16px;
//           background: #f3f4f6;
//           padding: 6px 12px;
//           border-radius: 40px;
//           width: 100%;
//         }

//         @media (min-width: 768px) {
//           .method-container {
//             margin-bottom: 20px;
//             padding: 8px 16px;
//           }
//         }

//         .method-label {
//           display: flex;
//           align-items: center;
//           gap: 4px;
//           font-size: 12px;
//           color: #4b5563;
//         }

//         @media (min-width: 768px) {
//           .method-label {
//             gap: 6px;
//             font-size: 14px;
//           }
//         }

//         .method-label.active {
//           color: #4361ee;
//           font-weight: 500;
//         }

//         .method-label i {
//           font-size: 12px;
//         }

//         @media (min-width: 768px) {
//           .method-label i {
//             font-size: 14px;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };



import React, { useState } from 'react';
import InputField from './common/InputField';
import Button from './common/Button';
import ToggleSwitch from './common/ToggleSwitch';
import FormContainer from './common/FormContainer';

const Login = () => {
  const [isSignUpActive, setIsSignUpActive] = useState(false);
  const [signInMethod, setSignInMethod] = useState('email');
  const [signUpMethod, setSignUpMethod] = useState('email');
  
  // Password visibility states
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [showSignInPassword, setShowSignInPassword] = useState(false);

  // Form state
  const [signUpData, setSignUpData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: ''
  });

  const [signInData, setSignInData] = useState({
    email: '',
    mobile: '',
    password: '',
    rememberMe: false
  });

  const handleSignUpChange = (e) => {
    setSignUpData({
      ...signUpData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignInChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setSignInData({
      ...signInData,
      [e.target.name]: value
    });
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    console.log('Sign Up Data:', signUpData);
    // Add your sign up logic here
  };

  const handleSignInSubmit = (e) => {
    e.preventDefault();
    console.log('Sign In Data:', signInData);
    // Add your sign in logic here
  };

  // Toggle password visibility
  const toggleSignUpPassword = () => {
    setShowSignUpPassword(!showSignUpPassword);
  };

  const toggleSignInPassword = () => {
    setShowSignInPassword(!showSignInPassword);
  };

  // Pezzi Softech Logo SVG Component - Fixed version without "auto" height
  const PezziLogo = ({ isWhite = false, isMobile = false }) => {
    const primaryColor = isWhite ? '#ffffff' : '#2563EB';
    const textColor = isWhite ? '#ffffff' : '#111827';
    const subTextColor = isWhite ? '#ffffff' : '#374151';
    const taglineColor = isWhite ? '#ffffff' : '#6B7280';
    
    // Adjust sizes for mobile
    const iconSize = isMobile ? 25 : 35;
    const iconSize2 = isMobile ? 20 : 30;
    const rectWidth = isMobile ? 60 : 80;
    const rectHeight = isMobile ? 25 : 35;
    const titleSize = isMobile ? 28 : 48;
    const subTitleSize = isMobile ? 16 : 28;
    const taglineSize = 18;
    const translateX = isMobile ? 40 : 60;
    
    return (
      <svg 
        width="100%" 
        height={isMobile ? "40" : "60"} 
        viewBox="0 0 600 200" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ maxWidth: '100%' }}
      >
        <rect width="600" height="200" fill="transparent"/>
        <g transform={`translate(${translateX},60)`}>
          <circle cx="50" cy="40" r={iconSize} fill={primaryColor}/>
          <circle cx="90" cy="40" r={iconSize2} fill={primaryColor}/>
          <circle cx="70" cy="20" r={iconSize2} fill={primaryColor}/>
          <rect x="40" y="40" width={rectWidth} height={rectHeight} fill={primaryColor}/>
          
          {/* Tech circuit lines */}
          <line 
            x1="55" y1="50" x2="85" y2="50" 
            stroke={isWhite ? "#4361ee" : "#ffffff"} 
            strokeWidth={isMobile ? "3" : "4"}
          />
          <circle cx="55" cy="50" r={isMobile ? "3" : "5"} fill={isWhite ? "#4361ee" : "#ffffff"}/>
          <circle cx="85" cy="50" r={isMobile ? "3" : "5"} fill={isWhite ? "#4361ee" : "#ffffff"}/>
        </g>

        <text 
          x={isMobile ? "140" : "200"} 
          y={isMobile ? "80" : "100"} 
          fontFamily="Arial, Helvetica, sans-serif" 
          fontSize={titleSize} 
          fontWeight="bold" 
          fill={textColor}
        >
          Pezzi
        </text>

        <text 
          x={isMobile ? "140" : "200"} 
          y={isMobile ? "110" : "140"} 
          fontFamily="Arial, Helvetica, sans-serif" 
          fontSize={subTitleSize} 
          fill={subTextColor}
        >
          {isMobile ? "Softech" : "Softech India LLP"}
        </text>

        {!isMobile && (
          <text 
            x="200" 
            y="170" 
            fontFamily="Arial, Helvetica, sans-serif" 
            fontSize={taglineSize} 
            fill={taglineColor}
          >
            Cloud Payroll & Attendance Solutions
          </text>
        )}
      </svg>
    );
  };

  // Password input field with eye icon component
  const PasswordInput = ({ 
    placeholder, 
    value, 
    onChange, 
    name, 
    showPassword, 
    togglePassword,
    required = true 
  }) => {
    return (
      <div className="relative w-full mb-4">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <i className="fas fa-lock text-gray-400"></i>
        </div>
        <input
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4361ee] focus:border-transparent text-sm"
        />
        <button
          type="button"
          onClick={togglePassword}
          className="absolute inset-y-0 right-0 pr-3 flex items-center focus:outline-none"
        >
          <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-gray-400 hover:text-[#4361ee]`}></i>
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex items-center justify-center p-2 sm:p-4">
      
      <div className="relative w-full max-w-4xl min-h-[500px] sm:min-h-[550px] bg-white rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Sign Up Form - Full width on mobile */}
        <div className={`
          absolute top-0 h-full w-full md:w-1/2 flex justify-center items-center
          transition-all duration-700 ease-in-out left-0
          ${isSignUpActive ? 'translate-x-0 opacity-100 z-10 md:translate-x-full' : 'translate-x-0 opacity-0 z-0 md:translate-x-0'}
        `}>
          <form className="w-11/12 sm:w-4/5 flex flex-col items-center" onSubmit={handleSignUpSubmit}>
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-5 text-gray-800">Create Account</h1>
            
            <ToggleSwitch
              leftLabel="Email"
              rightLabel="Mobile"
              leftIcon="envelope"
              rightIcon="phone"
              checked={signUpMethod === 'mobile'}
              onChange={setSignUpMethod}
              leftValue="email"
              rightValue="mobile"
            />

            <InputField
              type="text"
              placeholder="Full Name"
              icon="user"
              name="fullName"
              value={signUpData.fullName}
              onChange={handleSignUpChange}
              required
            />

            {signUpMethod === 'email' ? (
              <InputField
                type="email"
                placeholder="Email Address"
                icon="envelope"
                name="email"
                value={signUpData.email}
                onChange={handleSignUpChange}
                required
              />
            ) : (
              <InputField
                type="tel"
                placeholder="Mobile Number"
                icon="phone"
                name="mobile"
                value={signUpData.mobile}
                onChange={handleSignUpChange}
                pattern="[0-9]{10}"
                title="Please enter 10 digit mobile number"
                required
              />
            )}

            <PasswordInput
              placeholder="Password"
              name="password"
              value={signUpData.password}
              onChange={handleSignUpChange}
              showPassword={showSignUpPassword}
              togglePassword={toggleSignUpPassword}
              required
            />

            <Button type="submit" variant="primary">
              Sign Up
            </Button>

            {/* Mobile-only switch to Sign In */}
            <p className="mt-4 text-sm text-gray-600 md:hidden">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setIsSignUpActive(false)}
                className="text-[#4361ee] font-semibold hover:underline focus:outline-none"
              >
                Sign In
              </button>
            </p>
          </form>
        </div>

        {/* Sign In Form - Full width on mobile */}
        <div className={`
          absolute top-0 h-full w-full md:w-1/2 flex justify-center items-center
          transition-all duration-700 ease-in-out left-0
          ${isSignUpActive ? 'translate-x-0 opacity-0 z-0 md:translate-x-full' : 'translate-x-0 opacity-100 z-10 md:translate-x-0'}
        `}>
          <form className="w-11/12 sm:w-4/5 flex flex-col items-center" onSubmit={handleSignInSubmit}>
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-5 text-gray-800">Sign In</h1>

            <ToggleSwitch
              leftLabel="Email"
              rightLabel="Mobile"
              leftIcon="envelope"
              rightIcon="phone"
              checked={signInMethod === 'mobile'}
              onChange={setSignInMethod}
              leftValue="email"
              rightValue="mobile"
            />

            {signInMethod === 'email' ? (
              <InputField
                type="email"
                placeholder="Email Address"
                icon="envelope"
                name="email"
                value={signInData.email}
                onChange={handleSignInChange}
                required
              />
            ) : (
              <InputField
                type="tel"
                placeholder="Mobile Number"
                icon="phone"
                name="mobile"
                value={signInData.mobile}
                onChange={handleSignInChange}
                pattern="[0-9]{10}"
                title="Please enter 10 digit mobile number"
                required
              />
            )}

            <PasswordInput
              placeholder="Password"
              name="password"
              value={signInData.password}
              onChange={handleSignInChange}
              showPassword={showSignInPassword}
              togglePassword={toggleSignInPassword}
              required
            />

            <div className="flex items-center justify-between w-full my-2.5">
              <label className="flex items-center text-xs sm:text-sm text-gray-600 whitespace-nowrap">
                <input 
                  type="checkbox" 
                  name="rememberMe"
                  checked={signInData.rememberMe}
                  onChange={handleSignInChange}
                  className="mr-2 rounded" 
                />
                Remember me
              </label>
              <a href="#" className="text-xs sm:text-sm text-gray-600 hover:text-[#4361ee] whitespace-nowrap ml-2">
                Forgot password?
              </a>
            </div>

            <Button type="submit" variant="primary">
              Sign In
            </Button>

            {/* Register Link for New Users */}
            <p className="mt-4 text-xs sm:text-sm text-gray-600">
              New user?{' '}
              <button
                type="button"
                onClick={() => setIsSignUpActive(true)}
                className="text-[#4361ee] font-semibold hover:underline focus:outline-none"
              >
                Register here
              </button>
            </p>
          </form>
        </div>

        {/* Overlay Container - Hidden on mobile, visible on md screens and up */}
        <div className={`hidden md:block absolute top-0 left-0 md:left-1/2 w-full md:w-1/2 h-full overflow-hidden transition-all duration-700 ease-in-out z-20 ${
          isSignUpActive ? 'md:-translate-x-full' : 'md:translate-x-0'
        }`}>
          <div className={`relative -left-full md:-left-full w-full md:w-[200%] h-full bg-gradient-to-r from-[#4361ee] to-[#3a0ca3] text-white transition-all duration-700 ease-in-out ${
            isSignUpActive ? 'md:translate-x-1/2' : 'md:translate-x-0'
          }`}>
            
            {/* Overlay Left - Shown when Sign Up is active */}
            <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center text-center p-8 transition-all duration-700 ease-in-out top-0 left-0 ${
              isSignUpActive ? 'md:translate-x-0 opacity-100' : 'md:-translate-x-1/5 opacity-0'
            }`}>
              <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
              <p className="mb-4">Already have an account?</p>
              
              {/* Toggle Switch for Sign In Method */}
              <div className="bg-white/20 rounded-full p-2 mb-6 w-full max-w-[250px]">
                <div className="flex items-center justify-center gap-2">
                  <span className={`text-sm font-medium transition-colors ${
                    signInMethod === 'email' ? 'text-white' : 'text-white/60'
                  }`}>
                    <i className="fas fa-envelope mr-1"></i>
                    Email
                  </span>
                  
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={signInMethod === 'mobile'}
                      onChange={(e) => setSignInMethod(e.target.checked ? 'mobile' : 'email')}
                    />
                    <span className="slider round bg-white/30"></span>
                  </label>

                  <span className={`text-sm font-medium transition-colors ${
                    signInMethod === 'mobile' ? 'text-white' : 'text-white/60'
                  }`}>
                    <i className="fas fa-phone mr-1"></i>
                    Mobile
                  </span>
                </div>
              </div>

              <Button 
                onClick={() => setIsSignUpActive(false)}
                variant="ghost"
                className="mt-2"
              >
                Sign In with {signInMethod === 'email' ? 'Email' : 'Mobile'}
              </Button>
            </div>

            {/* Overlay Right - Shown when Sign In is active - WITH PEZZI LOGO */}
            <div className={`absolute w-full md:w-1/2 h-full flex flex-col justify-center items-center p-8 transition-all duration-700 ease-in-out top-0 right-0 ${
              isSignUpActive ? 'md:translate-x-0 opacity-0' : 'md:translate-x-0 opacity-100'
            }`}>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-md w-full">
                <div className="hidden sm:block">
                  <PezziLogo isWhite={true} isMobile={false} />
                </div>
                <div className="block sm:hidden">
                  <PezziLogo isWhite={true} isMobile={true} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* Toggle Switch Styles */
        .switch {
          position: relative;
          display: inline-block;
          width: 46px;
          height: 22px;
          margin: 0 4px;
        }

        @media (min-width: 768px) {
          .switch {
            width: 50px;
            height: 24px;
            margin: 0 8px;
          }
        }

        .switch input {
          opacity: 0;
          width: 0;
          height: 0;
          z-index: 10;
          position: relative;
          cursor: pointer;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #ccc;
          transition: .3s;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 16px;
          width: 16px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: .3s;
        }

        @media (min-width: 768px) {
          .slider:before {
            height: 18px;
            width: 18px;
          }
        }

        input:checked + .slider {
          background-color: #4361ee;
        }

        input:focus + .slider {
          box-shadow: 0 0 1px #4361ee;
        }

        input:checked + .slider:before {
          transform: translateX(24px);
        }

        @media (min-width: 768px) {
          input:checked + .slider:before {
            transform: translateX(26px);
          }
        }

        .slider.round {
          border-radius: 24px;
        }

        .slider.round:before {
          border-radius: 50%;
        }

        .method-container {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          background: #f3f4f6;
          padding: 6px 12px;
          border-radius: 40px;
          width: 100%;
        }

        @media (min-width: 768px) {
          .method-container {
            margin-bottom: 20px;
            padding: 8px 16px;
          }
        }

        .method-label {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: #4b5563;
        }

        @media (min-width: 768px) {
          .method-label {
            gap: 6px;
            font-size: 14px;
          }
        }

        .method-label.active {
          color: #4361ee;
          font-weight: 500;
        }

        .method-label i {
          font-size: 12px;
        }

        @media (min-width: 768px) {
          .method-label i {
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;

// export default Login;

        
