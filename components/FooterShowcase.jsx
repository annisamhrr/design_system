'use client';
import styled from "styled-components";
import Footer from "./Footer";
import ComponentPreview from "./ComponentPreview";

const ShowcaseContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
`;

const Container = styled.div`
  width: 100%;
  border: 1px solid #eee; /* Light border to show boundaries if white */
`;

export default function FooterShowcase() {
  return (
    <ShowcaseContainer>

      <ComponentPreview
        title="Variant 1: Simple (Minimal Bar)"
        code={`<Footer variant="simple" />`}
      >
        <Container>
          <Footer variant="simple" />
        </Container>
      </ComponentPreview>

      <ComponentPreview
        title="Variant 2: Corporate (Sitemap)"
        code={`<Footer variant="corporate" />`}
      >
        <Container>
          <Footer variant="corporate" />
        </Container>
      </ComponentPreview>

      <ComponentPreview
        title="Variant 3: Modern (Newsletter)"
        code={`<Footer variant="modern" />`}
      >
        <Container>
          <Footer variant="modern" />
        </Container>
      </ComponentPreview>

    </ShowcaseContainer>
  );
}