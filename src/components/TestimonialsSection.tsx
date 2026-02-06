import React from 'react';
import styles from '../styles/TestimonialsSection.module.css';

interface TestimonialCardProps {
  quote: string;
  author: string;
  company: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, author, company }) => {
  return (
    <div className={styles.card}>
      <p className={styles.quote}>"{quote}"</p>
      <p className={styles.author}>- {author}</p>
      <p className={styles.company}>{company}</p>
    </div>
  );
};

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      quote: "SWISH transformed our team dynamics! Communication improved dramatically, and everyone felt more connected.",
      author: "Jane Doe",
      company: "Tech Innovators Inc."
    },
    {
      quote: "The experiences offered by SWISH are incredibly well-designed and genuinely brought our church small groups closer.",
      author: "Pastor Mark Johnson",
      company: "Community Church"
    },
    {
      quote: "We used SWISH for our annual corporate retreat, and it was a huge success. Engaging, fun, and highly professional.",
      author: "Sarah Lee",
      company: "Global Solutions Co."
    },
  ];

  return (
    <section className={styles.testimonials}>
      <h2>What Our Clients Say</h2>
      <div className={styles.cardsContainer}>
        {testimonials.map((testimonial, index) => (
          <TestimonialCard key={index} {...testimonial} />
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
