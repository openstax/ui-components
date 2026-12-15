import fs from 'fs';
import path from 'path';
import { act, render } from '@testing-library/react';
import { Mask, Modal, ModalBody, ModalCard, ModalWrapper } from './Modal';
import userEvent from '@testing-library/user-event';

describe('Modal', () => {
  let root: HTMLElement;

  beforeEach(() => {
    root = document.createElement('main');
    root.id = 'root';
    document.body.append(root);
  });

  it('matches snapshot', () => {
    render(
      <Modal onModalClose={jest.fn()} show={true} heading='Heading'>
        <ModalBody>Modal Body</ModalBody>
      </Modal>, { container: root }
    );
    expect(document.body).toMatchSnapshot();
  });

  it('hides', () => {
    render(
      <Modal onModalClose={jest.fn()} show={false} heading='Heading'>
        <ModalBody>Modal Body</ModalBody>
      </Modal>, { container: root }
    );
    expect(document.body).toMatchSnapshot();
  });

  it('composes a render-callback className on the mask', () => {
    render(
      <Mask className={() => 'caller-class'}>
        <ModalWrapper>
          <ModalCard aria-label='Dialog'>Modal Body</ModalCard>
        </ModalWrapper>
      </Mask>, { container: root }
    );

    expect(document.querySelector('.mask')?.className).toContain('caller-class');
  });

  it('calls onClose when close button is clicked', async () => {
    const onClose = jest.fn();
    const user = userEvent.setup();

    await act(async() => {
      const overlay = render(<Modal heading='Heading' show onModalClose={onClose} />);
      await user.type(overlay.container, '{esc}');
    });

    expect(onClose).toHaveBeenCalled();
  });

  describe('card edge', () => {
    // jsdom does not apply stylesheets, so the rule is checked in the source.
    const css = fs.readFileSync(path.join(__dirname, 'Modal.css'), 'utf8');

    it('has a border in forced-colors mode, which drops its box-shadow', () => {
      expect(css).toMatch(/@media \(forced-colors: active\)\s*\{\s*\.modal-card\s*\{[^}]*border:/);
    });

    it('has no border outside forced-colors mode', () => {
      expect(css).not.toMatch(/^\.modal-card\s*\{[^}]*border:/m);
    });

    it('keeps its declared width when the border is added', () => {
      expect(css).toMatch(/@media \(forced-colors: active\)\s*\{\s*\.modal-card\s*\{[^}]*box-sizing:\s*border-box/);
    });
  });
});
