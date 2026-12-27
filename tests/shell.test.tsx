import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { App } from '../src/app/App';

test('renders the homepage with a skip link and all three page landmarks', () => {
  const html = renderToStaticMarkup(<App />);

  expect(html).toMatch(/<header\b[^>]*>.*GymPioneer.*<\/header>/);
  expect(html).toMatch(
    /<main\b[^>]*id="main-content"[^>]*>.*<h1[^>]*>GymPioneer<\/h1>.*<\/main>/,
  );
  expect(html).toMatch(/<footer\b[^>]*>.*Source on GitHub.*<\/footer>/);
  expect(html).toContain('href="#main-content"');
});
