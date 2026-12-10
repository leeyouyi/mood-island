export function PlaceholderPage({ title }: { title: string }) {
  return (
    <section>
      <h1 style={{ fontSize: 'var(--text-xl)' }}>{title}</h1>
      <p style={{ marginTop: 8, color: 'var(--color-text-muted)' }}>這個畫面還在施工中。</p>
    </section>
  );
}
