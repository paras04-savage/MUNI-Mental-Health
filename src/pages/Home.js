// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Brain, GamepadIcon, Calendar, Shield, CheckCircle, Star, Activity } from 'lucide-react';

// const Home = () => {
//   const features = [
//     {
//       icon: Brain,
//       title: 'AI-Powered Assessment',
//       description: 'Advanced AI chatbot conducts personalized mental health evaluations',
//       color: 'from-blue-500 to-blue-600'
//     },
//     {
//       icon: GamepadIcon,
//       title: 'Mental Wellness Games',
//       description: 'Interactive games designed to improve cognitive function and wellbeing',
//       color: 'from-green-500 to-green-600'
//     },
//     {
//       icon: Calendar,
//       title: 'Expert Consultations',
//       description: 'Connect with certified mental health professionals',
//       color: 'from-purple-500 to-purple-600'
//     },
//     {
//       icon: Shield,
//       title: 'Complete Privacy',
//       description: 'Your mental health data is encrypted and completely confidential',
//       color: 'from-red-500 to-red-600'
//     }
//   ];

//   const benefits = [
//     'Personalized mental health assessment',
//     'Real-time AI-powered analysis',
//     'Professional consultation booking',
//     'Gamified wellness activities',
//     'Progress tracking and reports',
//     'Hindi and English support'
//   ];

//   const testimonials = [
//     {
//       name: 'Priya Sharma',
//       role: 'Software Engineer',
//       content: 'MindCare helped me understand my mental health better. The AI assessment was incredibly accurate!',
//       rating: 5,
//       avatar: '👩‍💻'
//     },
//     {
//       name: 'Rajesh Kumar',
//       role: 'Student',
//       content: 'The consultation booking feature is amazing. I got connected with a great psychologist.',
//       rating: 5,
//       avatar: '👨‍🎓'
//     },
//     {
//       name: 'Anjali Patel',
//       role: 'Teacher',
//       content: 'Playing the mental wellness games has become part of my daily routine.',
//       rating: 5,
//       avatar: '👩‍🏫'
//     }
//   ];

//   return (
//     <div sx={{backgroundColor:"black"}}>
//       <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50">
      
//       {/* Hero Section */}
//       <section className="relative py-20 bg-gradient-to-br from-blue-50 to-purple-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center justify-center">
            
//             <div>
//               <h1 className="text-center lg:text-6xl font-bold text-gray-900 mb-6">
//                 आपकी{' '}
//                 <span className="gradient-text">Mental Health</span>{' '}
//                 हमारी प्राथमिकता
//               </h1>
//               <p className="text-xl text-gray-600 mb-8 leading-relaxed">
//                 AI-powered mental health assessment, personalized recommendations, 
//                 and professional consultations - all in one platform.
//               </p>
              
//               <div className="flex flex-col sm:flex-row gap-4 mb-8">
//                 <Link
//                   to="/register"
//                   className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg"
//                 >
//                   Get Started Free
//                 </Link>
//                 <Link
//                   to="/login"
//                   className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 font-semibold rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-200"
//                 >
//                   Sign In
//                 </Link>
//               </div>

//               <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
//                 <div className="text-center">
//                   <div className="text-2xl font-bold text-blue-600">10K+</div>
//                   <div className="text-sm text-gray-600">Users Helped</div>
//                 </div>
//                 <div className="text-center">
//                   <div className="text-2xl font-bold text-green-600">95%</div>
//                   <div className="text-sm text-gray-600">Satisfaction</div>
//                 </div>
//                 <div className="text-center">
//                   <div className="text-2xl font-bold text-purple-600">24/7</div>
//                   <div className="text-sm text-gray-600">Support</div>
//                 </div>
//               </div>
//             </div>

//             <div className="relative">
//               <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8">
//                 <div className="flex items-center space-x-4 mb-6">
//                   <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
//                     <Brain className="w-8 h-8 text-white" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-gray-900">AI Assessment</h3>
//                     <p className="text-sm text-gray-600">Personalized evaluation</p>
//                   </div>
//                 </div>
                
//                 <div className="space-y-4">
//                   <div className="flex items-center space-x-3">
//                     <CheckCircle className="w-5 h-5 text-green-500" />
//                     <span className="text-gray-700">Comprehensive analysis</span>
//                   </div>
//                   <div className="flex items-center space-x-3">
//                     <CheckCircle className="w-5 h-5 text-green-500" />
//                     <span className="text-gray-700">Professional recommendations</span>
//                   </div>
//                   <div className="flex items-center space-x-3">
//                     <CheckCircle className="w-5 h-5 text-green-500" />
//                     <span className="text-gray-700">Progress tracking</span>
//                   </div>
//                 </div>

//                 <div className="mt-6 p-4 bg-blue-50 rounded-xl">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium text-blue-900">Assessment Progress</span>
//                     <span className="text-sm text-blue-700">8/8 Complete</span>
//                   </div>
//                   <div className="mt-2 w-full bg-blue-200 rounded-full h-2">
//                     <div className="bg-blue-600 h-2 rounded-full w-full"></div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold text-gray-900 mb-4">
//               Comprehensive Mental Health Solution
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Everything you need to understand, improve, and maintain your mental wellbeing in one integrated platform.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {features.map((feature, index) => {
//               const Icon = feature.icon;
//               return (
//                 <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
//                   <div className={`p-3 bg-gradient-to-r ${feature.color} rounded-xl w-fit mb-4`}>
//                     <Icon className="w-6 h-6 text-white" />
//                   </div>
//                   <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
//                   <p className="text-gray-600">{feature.description}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Benefits Section */}
//       <section className="py-20 bg-gradient-to-r from-blue-500 to-purple-600">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
//             <div>
//               <h2 className="text-4xl font-bold text-white mb-6">
//                 Why Choose MUNI?
//               </h2>
//               <p className="text-blue-100 text-lg mb-8">
//                 Our platform combines cutting-edge AI technology with human expertise to provide the most comprehensive mental health care experience.
//               </p>
              
//               <div className="space-y-4">
//                 {benefits.map((benefit, index) => (
//                   <div key={index} className="flex items-center space-x-3">
//                     <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
//                     <span className="text-blue-100">{benefit}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="relative">
//               <div className="bg-white rounded-2xl p-8 shadow-2xl">
//                 <div className="text-center mb-6">
//                   <Activity className="w-16 h-16 text-blue-500 mx-auto mb-4" />
//                   <h3 className="text-2xl font-bold text-gray-900">Real-time Insights</h3>
//                 </div>
                
//                 <div className="space-y-4">
//                   <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
//                     <span className="text-gray-700">Stress Level</span>
//                     <span className="text-blue-600 font-semibold">Low</span>
//                   </div>
//                   <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
//                     <span className="text-gray-700">Wellbeing</span>
//                     <span className="text-green-600 font-semibold">Good</span>
//                   </div>
//                   <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
//                     <span className="text-gray-700">Social Health</span>
//                     <span className="text-purple-600 font-semibold">Great</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section className="py-20 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
//             <p className="text-xl text-gray-600">Thousands of people have transformed their mental health with MUNI</p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {testimonials.map((testimonial, index) => (
//               <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
//                 <div className="flex items-center mb-4">
//                   {[...Array(testimonial.rating)].map((_, i) => (
//                     <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
//                   ))}
//                 </div>
//                 <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
//                 <div className="flex items-center">
//                   <div className="text-3xl mr-3">{testimonial.avatar}</div>
//                   <div>
//                     <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
//                     <p className="text-sm text-gray-500">{testimonial.role}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600">
//         <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
//           <h2 className="text-4xl font-bold text-white mb-6">
//             Ready to Start Your Mental Health Journey?
//           </h2>
//           <p className="text-xl text-purple-100 mb-8">
//             Join thousands of users who have already transformed their mental wellbeing with MUNI.
//           </p>
          
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link
//               to="/register"
//               className="inline-flex items-center justify-center px-8 py-4 bg-white text-purple-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-200 shadow-lg"
//             >
//               Start Free Assessment
//             </Link>
//             <Link
//               to="/login"
//               className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white font-semibold rounded-xl border-2 border-white hover:bg-white hover:text-purple-600 transition-all duration-200"
//             >
//               Sign In
//             </Link>
//           </div>

//           <p className="text-purple-200 text-sm mt-4">Free forever. No credit card required.</p>
//         </div>
//       </section>
//       </div>
//     </div>
//   );
// };

// export default Home;

// import React from "react";
// import { Link } from "react-router-dom";
// import "../styles/Home.css";

// const Home = () => {
//   const features = [
//     {
//       icon: "",
//       title: "AI-Powered Assessment",
//       description: "Advanced AI chatbot conducts personalized mental health evaluations"
//     },
//     {
//       icon: "",
//       title: "Mental Wellness Games",
//       description: "Interactive games designed to improve cognitive function and wellbeing"
//     },
//     {
//       icon: "",
//       title: "Expert Consultations",
//       description: "Connect with certified mental health professionals"
//     },
//     {
//       icon: "",
//       title: "Complete Privacy",
//       description: "Your mental health data is encrypted and completely confidential"
//     }
//   ];

//   return (
//     <div className="home-container">
      
//       {/* Hero Section */}
//       <section className="hero-section">
//         <h1>
//           आपकी <span className="highlight">Mental Health</span> हमारी प्राथमिकता
//         </h1>
//         <p>
//           AI-powered mental health assessment, personalized recommendations,
//           and professional consultations in one platform.
//         </p>

//         <div className="hero-buttons">
//           <Link to="/register" className="btn-primary">Get Started Free</Link>
//           <Link to="/login" className="btn-outline">Sign In</Link>
//         </div>

//         <div className="stats-grid">
//           <div>
//             <h3>10K+</h3>
//             <p>Users Helped</p>
//           </div>
//           <div>
//             <h3>95%</h3>
//             <p>Satisfaction</p>
//           </div>
//           <div>
//             <h3>24/7</h3>
//             <p>Support</p>
//           </div>
//         </div>
//       </section>

//       {/* Features */}
//       <section className="features-section">
//         <h2>Comprehensive Mental Health Solution</h2>
//         <div className="feature-grid">
//           {features.map((item, i) => (
//             <div key={i} className="feature-card">
//               <span className="feature-icon">{item.icon}</span>
//               <h3>{item.title}</h3>
//               <p>{item.description}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="cta-section">
//         <h2>Ready to Start Your Mental Health Journey?</h2>
//         <p>Join thousands improving their mental wellbeing with MUNI.</p>
//         <div className="hero-buttons">
//           <Link to="/register" className="btn-white">Start Assessment</Link>
//           <Link to="/login" className="btn-border">Sign In</Link>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;
