import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NavBarButton } from './NavBarButton';
import { Info } from './svgs/Info';

describe('NavBarButton', () => {
  const dotsIcon = 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=';

  it('renders a label as text inside the button', () => {
    render(<NavBarButton label="button" />);

    const button = screen.getByRole('button', { name: 'button' });
    expect(button.textContent).toBe('button');
    expect(button.querySelector('img, svg')).toBeNull();
  });

  it('renders a string icon as a decorative image', () => {
    render(<NavBarButton icon={dotsIcon} aria-label="dots menu" />);

    const img = screen.getByRole('button', { name: 'dots menu' }).querySelector('img');
    expect(img?.getAttribute('src')).toBe(dotsIcon);
    expect(img?.getAttribute('alt')).toBe('');
    expect(img?.getAttribute('aria-hidden')).toBe('true');
  });

  it('renders a node icon as given, with no image wrapper', () => {
    render(<NavBarButton icon={<Info data-testid="icon" />} aria-label="info" />);

    const button = screen.getByRole('button', { name: 'info' });
    expect(button.querySelector('img')).toBeNull();
    expect(button.querySelector('[data-testid="icon"]')).not.toBeNull();
  });

  it('renders the icon before the label', () => {
    render(<NavBarButton label="Info" icon={<Info data-testid="icon" />} />);

    const button = screen.getByRole('button', { name: 'Info' });
    expect(button.firstElementChild?.getAttribute('data-testid')).toBe('icon');
    expect(button.lastElementChild?.textContent).toBe('Info');
  });

  it('names the button from its label', () => {
    render(<NavBarButton label="Info" icon={<Info />} />);

    expect(screen.getByRole('button', { name: 'Info' })).toBeTruthy();
  });

  it('prefers aria-label over the label for the name', () => {
    render(<NavBarButton label="Info" aria-label="More information" />);

    expect(screen.getByRole('button', { name: 'More information' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Info' })).toBeNull();
  });

  it('passes press handlers and isDisabled through to the button', async () => {
    const onPress = jest.fn();
    const { rerender } = render(<NavBarButton label="button" onPress={onPress} />);

    await userEvent.click(screen.getByRole('button', { name: 'button' }));
    expect(onPress).toHaveBeenCalledTimes(1);

    rerender(<NavBarButton label="button" onPress={onPress} isDisabled />);
    await userEvent.click(screen.getByRole('button', { name: 'button' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('composes a render-callback className', () => {
    render(<NavBarButton label="button" className={() => 'caller-button'} />);

    const button = document.querySelector('.navbar-button');
    expect(button?.className).toContain('navbar-button');
    expect(button?.className).toContain('caller-button');
  });

  it('keeps composing a string className', () => {
    render(<NavBarButton label="button" className='caller-button' />);

    const button = document.querySelector('.navbar-button');
    expect(button?.className).toContain('navbar-button');
    expect(button?.className).toContain('caller-button');
  });
});
