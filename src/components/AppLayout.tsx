const AppLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <a className="skip-link" href="#main-content">
      Skip to main content
    </a>
    <main id="main-content" tabIndex={-1}>
      {children}
    </main>
  </>
);

export default AppLayout;
