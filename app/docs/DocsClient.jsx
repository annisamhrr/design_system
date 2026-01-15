'use client';
import { useSearchParams } from 'next/navigation';

export default function DocsClient() {
  const section = useSearchParams().get('section');
  return <div>Section: {section}</div>;
}
