'use client';
import styled from "styled-components";
import Header from "./Header";
import ComponentPreview from "./ComponentPreview";

const ShowcaseContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
`;

const Container = styled.div`
  width: 100%;
`;

export default function HeaderShowcase() {
  return (
    <ShowcaseContainer>

      <ComponentPreview
        title="Default Variant"
        code={`<Header variant="default" />`}
      >
        <Container>
          <Header variant="default" />
        </Container>
      </ComponentPreview>

      <ComponentPreview
        title="Hero Variant"
        code={`<Header variant="hero" />`}
      >
        <Container>
          <Header variant="hero" />
        </Container>
      </ComponentPreview>

      <ComponentPreview
        title="Shimmer Variant"
        code={`<Header variant="shimmer" />`}
      >
        <Container>
          <Header variant="shimmer" />
        </Container>
      </ComponentPreview>

    </ShowcaseContainer>
  );
}
