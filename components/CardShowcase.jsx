import Card, {
  CardTitle,
  CardContent,
  CardImage,
  CardBody,
  CardFooter,
  ArticleTitle,
  ArticleExcerpt,
  Tag,
  ArticleButton,
} from './Card';
import ComponentPreview from './ComponentPreview';

export default function CardShowcase() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>

      <ComponentPreview
        title="Default Card"
        code={`<Card variant="default">
  <CardTitle>Default Card</CardTitle>
  <CardContent>
    Kartu sederhana dengan background maroon dan teks putih.
  </CardContent>
</Card>`}
      >
        <Card variant="default">
          <CardTitle>Default Card</CardTitle>
          <CardContent>
            Kartu sederhana dengan background maroon dan teks putih.
          </CardContent>
        </Card>
      </ComponentPreview>

      <ComponentPreview
        title="Article Card"
        code={`<Card variant="article">
  <CardBody>
    <ArticleTitle>Article Card</ArticleTitle>
    <ArticleExcerpt>...</ArticleExcerpt>
  </CardBody>
</Card>`}
      >
        <Card variant="article">
          <CardBody>
            <ArticleTitle>Article Card</ArticleTitle>
            <ArticleExcerpt>
              Discover best practices for using styled-components.
            </ArticleExcerpt>
            <div style={{ display: 'flex', gap: 8 }}>
              <Tag>CSS</Tag>
              <Tag>React</Tag>
            </div>
          </CardBody>
        </Card>
      </ComponentPreview>

      <ComponentPreview
        title="Article With Button"
        code={`<Card variant="articleWithButton">
  <CardImage>Image</CardImage>
  <CardBody>
    <ArticleTitle>Article With Button</ArticleTitle>
    <ArticleExcerpt>...</ArticleExcerpt>
    <CardFooter>
      <Tag>Tech</Tag>
      <ArticleButton>Read More</ArticleButton>
    </CardFooter>
  </CardBody>
</Card>`}
      >
        <Card variant="articleWithButton">
          <CardImage>Image</CardImage>
          <CardBody>
            <ArticleTitle>Article With Button</ArticleTitle>
            <ArticleExcerpt>
              Learn how to build modern UI with React.
            </ArticleExcerpt>
            <CardFooter>
              <Tag>Tech</Tag>
              <ArticleButton>Read More</ArticleButton>
            </CardFooter>
          </CardBody>
        </Card>
      </ComponentPreview>

    </div>
  );
}
