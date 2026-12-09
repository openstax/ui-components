import { act, render } from '@testing-library/react';
import { BodyPortalToastContainer, ToastContainer } from './ToastContainer';
import { ToastData } from '../types';

jest.useFakeTimers();

const toasts: ToastData[] = [
  { id: '1', title: 'Neutral', message: 'message' },
  { id: '2', title: 'Error', message: 'message', variant: 'failure', dismissAfterMs: 4000 },
  { id: '3', title: 'Success', message: 'message', variant: 'success', dismissAfterMs: 2000 },
];

const getContainer = () => document.body.querySelector('.toast-container') as HTMLElement;

describe.each([
  ['BodyPortalToastContainer', BodyPortalToastContainer],
  ['ToastContainer', ToastContainer],
])('%s', (_name, Container) => {
  let root: HTMLElement;

  beforeEach(() => {
    root = document.createElement('main');
    root.id = 'root';
    document.body.append(root);
  });

  afterEach(() => {
    root.remove();
  });

  it('shows each toast with its title, message and variant', () => {
    render(<Container toasts={toasts} />, { container: root });

    const shown = Array.from(getContainer().querySelectorAll('.toast'));
    expect(shown.map((toast) => toast.querySelector('.title')?.textContent)).toEqual(['Neutral', 'Error', 'Success']);
    expect(shown.map((toast) => toast.querySelector('.body')?.textContent)).toEqual(['message', 'message', 'message']);
    expect(shown.map((toast) => toast.firstElementChild?.className)).toEqual(['neutral', 'failure', 'success']);
  });

  it('is a polite live region on the page before any toast arrives', () => {
    const { rerender } = render(<Container toasts={[]} />, { container: root });
    const region = getContainer();

    expect(region.getAttribute('aria-live')).toBe('polite');
    expect(region.textContent).toBe('');

    rerender(<Container toasts={toasts} />);

    expect(getContainer()).toBe(region);
    expect(region.textContent).toContain('Neutral');
  });

  it('is not inline by default', () => {
    render(<Container toasts={toasts} />, { container: root });

    expect(getContainer().classList.contains('toast-container-inline')).toBe(false);
    expect(getContainer().querySelector('.toast-inline')).toBeNull();
  });

  it('marks the container and each toast as inline with the inline prop', () => {
    render(<Container toasts={toasts} inline={true} />, { container: root });

    expect(getContainer().classList.contains('toast-container-inline')).toBe(true);
    expect(getContainer().querySelectorAll('.toast.toast-inline')).toHaveLength(toasts.length);
  });

  it('keeps a class passed to it', () => {
    render(<Container toasts={toasts} className='mine' />, { container: root });

    expect(getContainer().classList.contains('toast-container')).toBe(true);
    expect(getContainer().classList.contains('mine')).toBe(true);
  });

  it('runs callback', () => {
    const callback = jest.fn();
    render(<Container toasts={toasts} onDismissToast={callback} />, { container: root });
    act(() => {
      jest.advanceTimersByTime(10000);
      expect(callback).toHaveBeenCalledWith('3');
      expect(callback).toHaveBeenCalledWith('2');
    });
  });
});

describe('BodyPortalToastContainer placement', () => {
  it('adds the container to <body> in the toast slot, not to the page content', () => {
    const root = document.createElement('main');
    document.body.append(root);

    render(<BodyPortalToastContainer toasts={toasts} />, { container: root });

    expect(getContainer().parentElement).toBe(document.body);
    expect(getContainer().dataset.portalSlot).toBe('toast');
    expect(root.querySelector('.toast-container')).toBeNull();
    root.remove();
  });
});

describe('ToastContainer placement', () => {
  it('stays where it is rendered', () => {
    const root = document.createElement('main');
    document.body.append(root);

    render(<ToastContainer toasts={toasts} />, { container: root });

    expect(root.querySelector('.toast-container')).not.toBeNull();
    root.remove();
  });
});
