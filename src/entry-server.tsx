import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';

export { SITE_FACTS } from './data/siteFacts';

export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
