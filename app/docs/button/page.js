'use client';
import styled from 'styled-components';
import ButtonShowcase from '../../../components/ButtonShowcase';

const PageHeader = styled.div`
  margin-bottom: 3rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  color: #800000;
  margin-bottom: 1rem;
`;

const Description = styled.p`
  font-size: 1.1rem;
  color: #666;
  line-height: 1.6;
`;

export default function ButtonPage() {
    return (
        <div>
            <PageHeader>
                <Title>Button</Title>
                <Description>
                    Buttons allow users to take actions, and make choices, with a single tap.
                    Our buttons come in various styles and states to fit any need.
                </Description>
            </PageHeader>
            <ButtonShowcase />
        </div>
    );
}
