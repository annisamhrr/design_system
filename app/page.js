'use client';
import styled from 'styled-components';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Card from '../components/Card';
import CodeBlock from '../components/CodeBlock';
import { motion } from 'framer-motion';

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Main = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #fff5f5 0%, #ffffff 100%);
`;

const Hero = styled.div`
  text-align: center;
  max-width: 800px;
  margin-bottom: 4rem;
`;

const Title = styled(motion.h1)`
  font-size: 3.5rem;
  font-weight: 800;
  background: linear-gradient(45deg, #800000, #ff4d4d);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1.5rem;
  line-height: 1.2;
`;

const Description = styled.p`
  font-size: 1.25rem;
  color: #666;
  line-height: 1.6;
  margin-bottom: 2.5rem;
`;

const CtaButton = styled.a`
  display: inline-block;
  background: #800000;
  color: white;
  padding: 1rem 2.5rem;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  font-size: 1.1rem;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(128, 0, 0, 0.2);
  }
`;

const PreviewSection = styled.div`
  width: 100%;
  max-width: 1000px;
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.05);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const PreviewText = styled.div``;
const PreviewTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

export default function Home() {
  return (
    <PageWrapper>
      <Header variant="default" />

      <Main>
        <Hero>
          <Title
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            The Ultimate Design System for Modern Apps
          </Title>
          <Description>
            A comprehensive library of accessible, reusable, and beautiful components.
            Built with React, Styled Components, and Framer Motion to speed up your development.
          </Description>
          <CtaButton href="/docs">Get Started →</CtaButton>
        </Hero>

        <PreviewSection>
          <PreviewText>
            <PreviewTitle>Component Preview</PreviewTitle>
            <p style={{ marginBottom: '1.5rem', color: '#555', lineHeight: '1.6' }}>
              Explore our diverse range of components. From simple cards to complex interactive elements, everything is designed to be flexible and easy to use.
            </p>
            <CodeBlock code={`<Card 
  title="Beautiful Design" 
  description="We prioritize aesthetics and usability." 
/>`} />
          </PreviewText>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Card
              title="Beautiful Design"
              description="We prioritize aesthetics and usability ensuring the best experience for your users."
              image="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=400&q=80"
              variant="default"
            />
          </div>
        </PreviewSection>
      </Main>

      <Footer variant="default" />
    </PageWrapper>
  );
}