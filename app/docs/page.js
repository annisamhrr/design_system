import { Suspense } from 'react';
import DocsClient from './DocsClient';

export default function DocsPage() {
  return (
    <Suspense fallback={<div>Loading docs...</div>}>
      <DocsClient />
    </Suspense>
  );
}
