import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import ProgramCard from "./components/ProgramCard";
import FaqItem from "./components/FaqItem";
import PopupForm from "./components/PopupForm";

function App() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="font-sans bg-white text-gray-800">
      {/* Navbar */}
      <header className="flex justify-between items-center px-6 py-4 shadow-sm bg-white fixed w-full z-50">
        <h1 className="text-2xl font-bold text-purple-600">Topmind Care</h1>
        <nav className="hidden md:flex gap-6 text-gray-700">
          <a href="#programs" className="hover:text-purple-600">Programs</a>
          <a href="#features" className="hover:text-purple-600">Features</a>
          <a href="#faq" className="hover:text-purple-600">FAQ</a>
          <a href="#parents" className="hover:text-purple-600">For Parents</a>
        </nav>
        <button 
          className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-4 py-2"
          onClick={() => setShowPopup(true)}
        >
          Start Free Trial
        </button>
      </header>

      {/* Hero Section */}
      <section className="pt-28 px-6 md:px-16 text-center md:text-left grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Mindfulness & Meditation for Kids (4–14)
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Fun, story-based meditations that build focus, kindness, and confidence.
          </p>
          <div className="flex gap-4 justify-center md:justify-start">
            <button 
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-5 py-3"
              onClick={() => setShowPopup(true)}
            >
              Start Free Trial
            </button>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full px-5 py-3">
              Explore Programs
            </button>
          </div>
        </div>
        <img 
  src="https://media.istockphoto.com/id/1025967582/photo/children-girls-doing-yoga-and-gymnastics-in-gym.jpg?s=612x612&w=0&k=20&c=42tIYQ0XfHMkK_Iz8OHg5gylgZKOdB_MFbz7Am4WXcY=" 
  alt="Mindfulness for kids" 
  className="w-full h-64 object-cover rounded-xl shadow-md"
/>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 px-6 md:px-16">
        <h3 className="text-3xl font-bold text-center mb-10">Programs for Every Age</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <ProgramCard 
            title="Little Explorers (4–6)" 
            desc="Short fun meditations with breathing, kindness, and gratitude games."
            img="https://cdn.cdnparenting.com/articles/2018/03/72136312-H-768x525.jpg"
          />
          <ProgramCard 
            title="Brave Thinkers (7–10)" 
            desc="Focus, stress-relief and kindness practices that build confidence."
            img="https://www.learnwithhomer.com/homer-blog/wp-content/uploads/sites/5/2022/01/meditation-for-kids_3.jpg"
          />
          <ProgramCard 
            title="Calm & Curious (11–14)" 
            desc="Longer meditations, stress management, and sleep stories."
            img="https://assets.oviahealth.com/wp-content/uploads/2023/04/ArticleHeader_Developmental-Guide-Age-14-1.jpg"
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-6 md:px-16 bg-gray-50">
        <h3 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h3>
        <div className="max-w-3xl mx-auto space-y-6">
          <FaqItem q="What ages is this for?" a="Programs are designed for children ages 4–14." />
          <FaqItem q="Is it safe and ad-free?" a="Yes, we designed it with no ads, privacy-first approach." />
          <FaqItem q="Can schools use it?" a="Yes, we offer special classroom packs." />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10 text-center">
        <p>© 2025 Topmind Care. All rights reserved.</p>
      </footer>

      {/* Popup Form */}
      <AnimatePresence>
        {showPopup && <PopupForm setShowPopup={setShowPopup} />}
      </AnimatePresence>
    </div>
  );
}

export default App;
