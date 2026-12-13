import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import {App} from './App';

// Animation is not the behavior under test; the real components run in browser QA.
vi.mock('react-particles-js', () => ({ default: () => null }));
vi.mock('react-typist', () => {
  const Typist = ({ children }) => <div>{children}</div>;
  Typist.Backspace = () => null;
  return { default: Typist };
});

afterEach(() => vi.unstubAllGlobals());

it('loads books through the same-origin API and enters the rating screen', async () => {
  const books = [{ id: '1', title: 'A book', author: 'An author' }];
  const fetchMock = vi.fn().mockResolvedValue({
    headers: new Headers({ 'content-type': 'application/json' }),
    json: async () => books,
  });
  vi.stubGlobal('fetch', fetchMock);
  const div = document.createElement('div');
  document.body.appendChild(div);
  let app;
  await act(async () => { app = ReactDOM.render(<App />, div); });
  expect(fetchMock).toHaveBeenCalledWith('/api/books-to-rate');
  expect(app.state.docs).toEqual(books);
  expect(div.querySelector('.start-button')).not.toBeNull();
  act(() => div.querySelector('.start-button').click());
  expect(app.state.screen).toBe('input');
  act(() => ReactDOM.unmountComponentAtNode(div));
  div.remove();
});
