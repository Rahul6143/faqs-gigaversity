import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const FlipCard = styled(Box)(({ theme, expanded }) => ({
  perspective: '1000px',
  minWidth: expanded ? '400px' : '300px',
  height: expanded ? '400px' : '300px',
  margin: '0 10px',
  padding: '10px',
  paddingTop: '20px',
  paddingLeft: '20px',
  paddingRight: '20px',
  justifyContent: 'space-between',
  textAlign: 'center',
  transition: 'all 0.3s ease',
}));

const FlipCardInner = styled(Box)(({ flipped }) => ({
  position: 'relative',
  width: '100%',
  height: '100%',
  justifyContent: 'center',
  textAlign: 'center',
  transition: 'transform 0.6s',
  transformStyle: 'preserve-3d',
  transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
}));

const CardSide = styled(Card)(({ theme }) => ({
  position: 'absolute',
  width: '100%',
  height: '100%',
  backfaceVisibility: 'hidden',
  border: '1px solid #e0e0e0',
  borderRadius: '16px',
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
}));

const FrontCard = styled(CardSide)(({ theme }) => ({
  backgroundColor: '#ffffff',
  transform: 'rotateY(0deg)',
}));

const BackCard = styled(CardSide)(({ theme }) => ({
  backgroundColor: '#00218eff',
  color: 'white',
  transform: 'rotateY(180deg)',
}));

const CarouselContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '20px 0',
}));

const ScrollContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  overflowX: 'hidden',
  scrollBehavior: 'smooth',
  gap: '20px',
  padding: '0 20px',
}));

const faqData = [
  {
    question: 'How is Gigaversity different from other EdTech platforms?',
    answer: 'Combines product-based learning, AI-driven assessments, startup funding, 150+ hiring partners, and job portal for career success.Combines product-based learning, AI-driven assessments, startup funding, 150+ hiring partners, and job portal for career success.Combines product-based learning, AI-driven assessments, startup funding, 150+ hiring partners, and job portal for career success.Combines product-based learning, AI-driven assessments, startup funding, 150+ hiring partners, and job portal for career success.'
  },
  {
    question: 'What does product-based learning mean at Gigaversity?',
    answer: 'Learn by building real products like CRMs, e-commerce, and OTT apps, gaining portfolio-ready skills employers value.'
  },
  {
    question: 'Does Gigaversity offer offline or online classes?',
    answer: 'Both. Attend live online sessions or study at our Madhapur, Hyderabad campus with mentors.'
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
    answer: 'Four phases: Foundation (1–3), Specialization (4–6), Product Building (7–9), Career Launch (10–12 months).'
  },
  {
    question: 'What do the L1 and L2 tests mean at Gigaversity?',
    answer: 'L1: AI aptitude test for career mapping. L2: Core skills test for product phase selection.'
  }
];

const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export default function FAQCarousel() {
  const scrollContainerRef = React.useRef(null);
  const [flippedCards, setFlippedCards] = React.useState({});
  const [expandedCards, setExpandedCards] = React.useState({});

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -320,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 320,
        behavior: 'smooth'
      });
    }
  };

  const handleCardFlip = (index) => {
    setFlippedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleExpandCard = (index, event) => {
    event.stopPropagation();
    setExpandedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        padding: '40px 20px',
        backgroundColor: 'rgba(183, 201, 255, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}
    >
            <Box sx={{ textAlign: 'center', marginBottom: '40px' }}>
        <Typography
          variant="h3"
          component="span"
          sx={{
            color: '#00218eff',
            fontWeight: 'bold'
          }}
        >
          Frequently Asked Questions
        </Typography>
      </Box>
      
      <CarouselContainer>
        <IconButton
          onClick={scrollLeft}
          sx={{
            position: 'absolute',
            left: '-20px',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: '#d49f00ff',
            color: 'white',
            '&:hover': {
              backgroundColor: '#bd9419ff',
            },
            zIndex: 2,
            width: '48px',
            height: '48px',
          }}
        >
          <ChevronLeftIcon />
        </IconButton>
        
        <ScrollContainer ref={scrollContainerRef}>
          {faqData.map((faq, index) => (
            <FlipCard key={index} expanded={expandedCards[index]} onClick={() => handleCardFlip(index)}>
              <FlipCardInner flipped={flippedCards[index]}>
                <FrontCard>
                  <CardContent sx={{ 
                    padding: '20px', 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: 'pointer'
                  }}>
                    <Typography
                      variant="h6"
                      component="h3"
                      sx={{
                        color: '#00218eff',
                        fontWeight: '600',
                        fontSize: '1rem',
                        lineHeight: '1.3',
                        textAlign: 'center',
                        marginBottom: '10px'
                      }}
                    >
                      {expandedCards[index] ? faq.question : truncateText(faq.question, 80)}
                    </Typography>
                    {!expandedCards[index] && faq.question.length > 80 && (
                      <Button
                        size="small"
                        onClick={(e) => handleExpandCard(index, e)}
                        sx={{
                          color: '#FFC614',
                          fontSize: '0.7rem',
                          textTransform: 'none',
                          padding: '2px 8px',
                          minWidth: 'auto',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 198, 20, 0.1)',
                          }
                        }}
                      >
                        Click to view more
                      </Button>
                    )}
                    {expandedCards[index] && (
                      <Button
                        size="small"
                        onClick={(e) => handleExpandCard(index, e)}
                        sx={{
                          color: '#FFC614',
                          fontSize: '0.7rem',
                          textTransform: 'none',
                          padding: '2px 8px',
                          minWidth: 'auto',
                          marginTop: '10px',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 198, 20, 0.1)',
                          }
                        }}
                      >
                        Show less
                      </Button>
                    )}
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#666',
                        marginTop: '10px',
                        fontSize: '0.8rem',
                        fontStyle: 'italic'
                      }}
                    >
                      Click to see answer
                    </Typography>
                  </CardContent>
                </FrontCard>
                
                <BackCard>
                  <CardContent sx={{ 
                    padding: '20px', 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: 'pointer'
                  }}>
                    <Typography
                      variant="body1"
                      sx={{
                        color: 'white',
                        lineHeight: '1.4',
                        fontSize: '0.9rem',
                        textAlign: 'center',
                        marginBottom: '10px'
                      }}
                    >
                      {expandedCards[index] ? faq.answer : truncateText(faq.answer, 120)}
                    </Typography>
                    {!expandedCards[index] && faq.answer.length > 120 && (
                      <Button
                        size="small"
                        onClick={(e) => handleExpandCard(index, e)}
                        sx={{
                          color: 'rgba(255,255,255,0.8)',
                          fontSize: '0.7rem',
                          textTransform: 'none',
                          padding: '2px 8px',
                          minWidth: 'auto',
                          '&:hover': {
                            backgroundColor: 'rgba(255,255,255,0.1)',
                          }
                        }}
                      >
                        Click to view more
                      </Button>
                    )}
                    {expandedCards[index] && (
                      <Button
                        size="small"
                        onClick={(e) => handleExpandCard(index, e)}
                        sx={{
                          color: 'rgba(255,255,255,0.8)',
                          fontSize: '0.7rem',
                          textTransform: 'none',
                          padding: '2px 8px',
                          minWidth: 'auto',
                          marginTop: '10px',
                          '&:hover': {
                            backgroundColor: 'rgba(255,255,255,0.1)',
                          }
                        }}
                      >
                        Show less
                      </Button>
                    )}
                  </CardContent>
                </BackCard>
              </FlipCardInner>
            </FlipCard>
          ))}
        </ScrollContainer>
        {/* commit */}
        <IconButton
          onClick={scrollRight}
          sx={{
            position: 'absolute',
            right: '-20px',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: '#FFC614',
            color: 'white',
            '&:hover': {
              backgroundColor: '#e0a800',
            },
            zIndex: 2,
            width: '48px',
            height: '48px',
          }}
        >
          <ChevronRightIcon />
        </IconButton>
      </CarouselContainer>
    </Box>
  );
}