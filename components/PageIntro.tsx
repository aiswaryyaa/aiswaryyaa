/** The title at the top of an inner page, with one line below it. */
export function PageIntro({ title, line }: { title: string; line: string }) {
  return (
    <div className="page-intro">
      <h1>{title}</h1>
      <p>{line}</p>
    </div>
  );
}
