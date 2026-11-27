// Page heading used at the top of every inner page.
export default function SectionTitle({ title, children }) {
  return (
    <header className="page-head">
      <h1>{title}</h1>
      {children ? <p className="lead">{children}</p> : null}
    </header>
  );
}
