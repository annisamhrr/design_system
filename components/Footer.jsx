'use client';
import styled, { css } from 'styled-components';
import { motion } from 'framer-motion';

/* ================= STYLED COMPONENTS ================= */

const Wrapper = styled.footer`
  width: 100%;
  font-family: 'Poppins', sans-serif;
  overflow: hidden;
`;

// --- Variant 1: Simple (Minimal Bar) ---
const SimpleFooter = styled.div`
  background-color: #800000;
  border-top: 1px solid rgba(255,255,255,0.2);
  padding: 1.5rem 2rem;
  color: #ffcccc;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const SimpleText = styled.div`
  font-size: 0.9rem;
  font-weight: 500;
`;

const SimpleNav = styled.nav`
  display: flex;
  gap: 1.5rem;
  
  a {
    color: white;
    text-decoration: none;
    font-size: 0.9rem;
    opacity: 0.8;
    &:hover { opacity: 1; text-decoration: underline; }
  }
`;

// --- Variant 2: Corporate (Sitemap Grid) ---
const CorporateFooter = styled.div`
  background-color: #2b0a0a; /* Deep Dark Maroon */
  color: #e0e0e0;
  padding: 4rem 2rem 1.5rem;
`;

const TopSection = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  padding-bottom: 3rem;
  margin-bottom: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 3rem;
`;

const BrandCol = styled.div`
  flex: 1;
  min-width: 250px;
`;

const CorpLogo = styled.h2`
  color: white;
  font-size: 1.8rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const LinksGrid = styled.div`
  flex: 2;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  min-width: 300px;
  
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const LinkCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const ColTitle = styled.h4`
  color: #ff8080;
  text-transform: uppercase;
  font-size: 0.85rem;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
`;

const FooterLink = styled.a`
  color: #ccc;
  text-decoration: none;
  font-size: 0.9rem;
  transition: 0.2s;
  &:hover { color: white; padding-left: 5px; }
`;

const BottomBar = styled.div`
  text-align: center;
  font-size: 0.85rem;
  opacity: 0.5;
`;

// --- Variant 3: Modern (Newsletter & Input) ---
const ModernFooter = styled.div`
  background: linear-gradient(180deg, #900000 0%, #600000 100%);
  color: white;
  padding: 5rem 2rem;
  text-align: center;
`;

const NewsletterContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
`;

const NewsTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
`;

const NewsDesc = styled.p`
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 2.5rem;
  line-height: 1.6;
`;

const InputGroup = styled.div`
  display: flex;
  gap: 10px;
  background: rgba(255,255,255,0.1);
  padding: 5px;
  border-radius: 50px;
  border: 1px solid rgba(255,255,255,0.2);
  
  @media (max-width: 500px) {
    flex-direction: column;
    background: transparent;
    border: none;
  }
`;

const Input = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  padding: 1rem 1.5rem;
  font-size: 1rem;
  color: white;
  outline: none;
  &::placeholder { color: rgba(255,255,255,0.6); }
`;

const SubscribeBtn = styled(motion.button)`
  background: white;
  color: #800000;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  
  @media (max-width: 500px) {
    width: 100%;
  }
`;

const ModernBottom = styled.div`
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(255,255,255,0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 0.9rem;
  opacity: 0.8;
`;

/* ================= COMPONENT ================= */

/* ================= COMPONENT ================= */

export default function Footer({ variant = 'simple' }) {
  const safeVariant = variant ? variant.toLowerCase() : 'simple';

  if (safeVariant === 'modern') {
    return (
      <Wrapper>
        <ModernFooter>
          <NewsletterContainer>
            <NewsTitle>Stay in the loop</NewsTitle>
            <NewsDesc>
              Join 10,000+ designers and developers getting the latest updates, tips, and tricks delivered to their inbox.
            </NewsDesc>
            <InputGroup>
              <Input type="email" placeholder="Enter your email address" />
              <SubscribeBtn whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                Subscribe
              </SubscribeBtn>
            </InputGroup>
          </NewsletterContainer>
          <ModernBottom>
            <div>&copy; 2024 Design System</div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
              <a href="#" style={{ color: 'white', opacity: 0.8, textDecoration: 'none' }}>Twitter</a>
              <a href="#" style={{ color: 'white', opacity: 0.8, textDecoration: 'none' }}>Instagram</a>
              <a href="#" style={{ color: 'white', opacity: 0.8, textDecoration: 'none' }}>LinkedIn</a>
            </div>
          </ModernBottom>
        </ModernFooter>
      </Wrapper>
    );
  }

  if (safeVariant === 'corporate') {
    return (
      <Wrapper>
        <CorporateFooter>
          <TopSection>
            <BrandCol>
              <CorpLogo><span>🏢</span> Enterprise</CorpLogo>
              <p style={{ lineHeight: 1.6, opacity: 0.8, maxWidth: '300px' }}>
                Scalable solutions for modern businesses. We help you build better, faster, and more secure.
              </p>
            </BrandCol>
            <LinksGrid>
              <LinkCol>
                <ColTitle>Product</ColTitle>
                <FooterLink href="#">Features</FooterLink>
                <FooterLink href="#">Pricing</FooterLink>
                <FooterLink href="#">Enterprise</FooterLink>
              </LinkCol>
              <LinkCol>
                <ColTitle>Company</ColTitle>
                <FooterLink href="#">About</FooterLink>
                <FooterLink href="#">Careers</FooterLink>
                <FooterLink href="#">Contact</FooterLink>
              </LinkCol>
              <LinkCol>
                <ColTitle>Resources</ColTitle>
                <FooterLink href="#">Blog</FooterLink>
                <FooterLink href="#">Guides</FooterLink>
                <FooterLink href="#">Help Center</FooterLink>
              </LinkCol>
            </LinksGrid>
          </TopSection>
          <BottomBar>
            &copy; 2024 Enterprise Corp. Made with maroon passion.
          </BottomBar>
        </CorporateFooter>
      </Wrapper>
    );
  }

  // Default to Simple variant for 'simple' or any unknown variant
  return (
    <Wrapper>
      <SimpleFooter>
        <SimpleText>&copy; 2024 Design System. All rights reserved.</SimpleText>
        <SimpleNav>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Sitemap</a>
        </SimpleNav>
      </SimpleFooter>
    </Wrapper>
  );
}
