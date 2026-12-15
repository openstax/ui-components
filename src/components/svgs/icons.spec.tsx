import { render } from '@testing-library/react';
import { palette } from '../../theme/palette';
import { Info } from './Info';
import { LeftArrow } from './LeftArrow';
import { RightArrow } from './RightArrow';

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe.each([
  ['Info', Info],
  ['LeftArrow', LeftArrow],
  ['RightArrow', RightArrow],
])('%s', (_name, Icon) => {
  const fill = () => render(<Icon />).container.querySelector('path')?.getAttribute('fill') as string;

  it('is drawn in the palette grey', () => {
    expect(fill()).toBe(palette.darkGray);
  });

  // WCAG 1.4.11 asks for 3:1 against the page behind an icon that carries meaning.
  it.each([
    ['white', palette.white],
    ['the neutral-lighter page background', palette.neutralLighter],
  ])('is 3:1 or better on %s', (_label, background) => {
    expect(contrast(fill(), background)).toBeGreaterThanOrEqual(3);
  });
});
