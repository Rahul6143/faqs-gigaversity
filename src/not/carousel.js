import React, { useRef, useState } from 'react';
import Card from '../components/FaqCard';
import './Carousel.css';

const faqData = [
  {
    question: 'How is Gigaversity different from other EdTech platforms?',
    answer: 'Combines product-based learning, AI-driven assessments, startup funding, 150+ hiring partners, and job portal for career success.Combines product-based learning, AI-driven assessments, startup funding, 150+ hiring partners, and job portal for career success.',
  },
  {
    question: 'What does product-based learning mean at Gigaversity?',
    answer: 'Learn by building real products like CRMs, e-commerce, and OTT apps, gaining portfolio-ready skills employers value.',
  },
  {
    question: 'Does Gigaversity offer offline or online classes?',
    answer: 'Both. Attend live online sessions or study at our Madhapur, Hyderabad campus with mentors.',
  },
  {
    question: 'What programs does Gigaversity offer?',
    answer: 'Full-time Data Science, Full Stack Development, and Master Internship programs with product-building experience.'
  },
  {
    question: 'What is the duration of the Data Science program?',
    answer: '8 months core learning plus CRT: resume, portfolio, communication, interview prep, mock interviews, career mentorship.'
  },
  {
    question: 'What is the duration of the Full Stack Development program?',
    answer: '8 months core learning plus CRT: resume building, portfolio, communication skills, and mock interview training.'
  },
  {
    question: 'What is the learning structure at Gigaversity?',
    answer: 'Four phases: Foundation (1–3), Specialization (4–6), Product Building (7–9), Career Launch (10–12 months). (kept short)'
  },
  {
    question: 'What do the L1 and L2 tests mean at Gigaversity?',
    answer: 'L1: AI aptitude test for career mapping. L2: Core skills test for product phase selection.'
  },
];

function Carousel() {
  const gridRef = useRef(null);
  const [search, setSearch] = useState("");

  const scroll = (direction) => {
    const grid = gridRef.current;
    if (!grid) return;
    const scrollAmount = grid.offsetWidth * 0.7;
    grid.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
  };

  const filteredFaqs = faqData.filter(faq =>
    faq.question.toLowerCase().includes(search.toLowerCase()) ||
    faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <><div className="carousel-container">
        
          <h2>Frequently Asked Questions</h2>
          <div class="gradient-box">
          <input
            className="faq-search-bar"
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={e => setSearch(e.target.value)} />
            </div>
          <div className="carousel-row-wrapper">
            <div className="carousel-row" ref={gridRef}>
              {filteredFaqs.length === 0 ? (
                <div className="no-results">No questions found.</div>
              ) : (
                filteredFaqs.map((faq, idx) => (
                  <Card key={idx} number={idx + 1} question={faq.question} answer={faq.answer} />
                ))
              )}
            </div>
          
        </div>
        <div className="carousel-scroll-buttons">
            <button className="carousel-scroll-btn" onClick={() => scroll('left')}>&lt;</button>
            <button className="carousel-scroll-btn" onClick={() => scroll('right')}>&gt;</button>
        </div>
      </div>
      </>
    
  );
}

export default Carousel;