import React from 'react';
import { ToastData } from '../types';
import { BodyPortalToastContainer, ToastContainer } from './ToastContainer';
import './stories.css';

const toasts: ToastData[] = [
  { title: 'Neutral', message: 'message' },
  { title: 'Error', message: 'message', variant: 'failure', dismissAfterMs: 4000 },
  { title: 'Success', message: 'message', variant: 'success', dismissAfterMs: 2000 },
];

export const UsingBodyPortal = () => <BodyPortalToastContainer className="story-toast-container" toasts={toasts} />;
export const WithoutBodyPortal = () => <ToastContainer className="story-toast-container" toasts={toasts} />;

// The container is on the page, empty, before the first toast. Use this story to check announcements.
export const PushingToasts = () => {
  const [pushed, setPushed] = React.useState<ToastData[]>([]);
  const push = () => setPushed((current) => [...current, {
    id: String(current.length + 1),
    title: 'Success',
    message: `Your changes have been saved (${current.length + 1})`,
    variant: 'success',
    dismissAfterMs: 8000,
  }]);

  return <div className="story-padded">
    <button type="button" onClick={push}>Show a toast</button>
    <BodyPortalToastContainer className="story-toast-container" toasts={pushed} />
  </div>;
};
