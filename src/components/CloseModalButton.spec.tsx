import fs from 'fs';
import path from 'path';
import renderer from 'react-test-renderer';
import { contrast } from '../test/utils';
import { palette } from '../theme/palette';
import { CloseModalButton } from './CloseModalButton';

describe('CloseModalButton', () => {
  it('should render with default styles', () => {
    const tree = renderer.create(<CloseModalButton />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('should render with error variant styles', () => {
    const tree = renderer.create(<CloseModalButton variant="error" />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('should render with inverted-circle variant styles', () => {
    const tree = renderer.create(<CloseModalButton variant="inverted-circle" />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});

describe('CloseModalButton color', () => {
  it('is 3:1 or better on the default modal header', () => {
    const css = fs.readFileSync(path.join(__dirname, 'CloseModalButton.css'), 'utf8');
    const token = /color: var\(--close-button-color, var\(--ox-color-([a-z-]+)\)\)/.exec(css)?.[1];
    const key = token?.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()) as keyof typeof palette;

    expect(palette[key]).toBeDefined();
    expect(contrast(palette[key], palette.neutralLighter)).toBeGreaterThanOrEqual(3);
  });
});
