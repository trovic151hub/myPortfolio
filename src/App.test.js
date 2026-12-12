import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import Projects from './components/Projects';

test('renders the portfolio with selected work, CV, and direct contact', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Victor\s*Adeyimika/i);
  expect(screen.getByRole('heading', { name: /selected work/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /view my work/i })).toHaveAttribute('href', '#projects');
  expect(screen.getByRole('link', { name: /download cv/i })).toHaveAttribute('download', 'Victor-Adeyimika-CV.pdf');
  expect(screen.getByRole('link', { name: /open whatsapp chat/i })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me\//));
});

test('turns only the project book while the rest of the portfolio stays available', () => {
  render(<App />);
  const next = screen.getByRole('button', { name: 'Next project' });
  expect(screen.getByRole('heading', { name: 'MedCore' })).toBeInTheDocument();
  fireEvent.click(next);
  expect(screen.getByRole('heading', { name: 'Pearl Skin Care' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Live demo for Pearl Skin Care' })).toHaveAttribute('href', 'https://pearlskincare.vercel.app/');
  expect(screen.queryByRole('heading', { name: 'MedCore' })).not.toBeInTheDocument();
  fireEvent.click(next);
  expect(screen.getByRole('heading', { name: 'Tendril' })).toBeInTheDocument();
  fireEvent.click(next);
  expect(screen.getByRole('heading', { name: 'Estatevita' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Egbeyemi Boluwatife' })).toHaveAttribute('href', 'https://egbeyemibolu.vercel.app/');
  expect(screen.getByRole('heading', { name: /technologies & services/i })).toBeInTheDocument();
});

test('credits the developer’s role and collaborators on a shared project', () => {
  render(
    <Projects projects={[{
      id: 'shared',
      title: 'Shared project',
      description: 'An example project.',
      tech: ['React'],
      role: 'Built the booking interface',
      collaborators: [{ name: 'Example Collaborator', url: 'https://example.com/' }],
    }]} />
  );
  expect(screen.getByText('Built the booking interface')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Example Collaborator' })).toHaveAttribute('href', 'https://example.com/');
});
