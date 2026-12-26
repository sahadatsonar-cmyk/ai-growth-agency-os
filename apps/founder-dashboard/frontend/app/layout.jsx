import './styles.css';

export const metadata = {
  title: 'Agency OS | Founder Workspace',
  description: 'Local Founder workspace for projects, tasks and approvals.',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
