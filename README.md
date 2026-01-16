# project-uts-copy

## Cara Install

```bash
npm install project-uts-copy
```

## Cara Penggunaan

Berikut adalah contoh penggunaan component `Button`:

```jsx
import { Button } from 'project-uts-copy';

export default function App() {
  return (
    <Button 
      label="Click Me" 
      variant="primary" 
      onClick={() => console.log('Button clicked')} 
    />
  );
}
```

## Available Variants (Button)

Component `Button` memiliki beberapa pilihan variant style:

- `default`
- `primary`
- `secondary`
- `danger`
- `outline`
