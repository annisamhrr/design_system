'use client';
import styled from 'styled-components';
import Button, { DownloadIcon } from './Button';
import ComponentPreview from './ComponentPreview';

const ShowcaseContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
`;

const Row = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
`;

export default function ButtonShowcase() {
    return (
        <ShowcaseContainer>

            <ComponentPreview
                title="Standard Variants"
                code={`<Button label="Default" variant="default" />
<Button label="Secondary" variant="secondary" />
<Button label="Danger" variant="danger" />
<Button label="Outline" variant="outline" />`}
            >
                <Row>
                    <Button label="Default" variant="default" />
                    <Button label="Secondary" variant="secondary" />
                    <Button label="Danger" variant="danger" />
                    <Button label="Outline" variant="outline" />
                </Row>
            </ComponentPreview>

            {/* <ComponentPreview
                title="Glass Variant"
                code={`<Button label="Glass Effect" variant="glass" />`}
            >
                <div style={{ background: '#333', padding: '2rem', borderRadius: '12px', width: '100%', display: 'flex', justifyContent: 'center' }}>
                    <Button label="Glass Effect" variant="glass" />
                </div>
            </ComponentPreview>

            <ComponentPreview
                title="Particle Animation"
                code={`<Button label="Click Me!" particle variant="advancedSideline" />`}
            >
                <Row>
                    <Button label="Click Me!" particle variant="advancedSideline" />
                </Row>
            </ComponentPreview>

            <ComponentPreview
                title="With Icon"
                code={`<Button label="Download" icon={<DownloadIcon />} variant="primary" />`}
            >
                <Row>
                    <Button label="Download" icon={<DownloadIcon />} variant="primary" />
                </Row>
            </ComponentPreview> */}

        </ShowcaseContainer>
    );
}
