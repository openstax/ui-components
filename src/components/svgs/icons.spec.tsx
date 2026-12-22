import { render } from '@testing-library/react';
import { palette } from '../../theme/palette';
import { Info } from './Info';
import { LeftArrow } from './LeftArrow';
import { RightArrow } from './RightArrow';
import { contrast } from '../../test/utils';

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
