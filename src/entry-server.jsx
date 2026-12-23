import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export function render(routePath) {
  return renderToString(<App initialPath={routePath} />);
}
