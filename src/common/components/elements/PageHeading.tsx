interface PageHeadingProps {
  title: string;
  description?: string;
}

const PageHeading = ({ title, description }: PageHeadingProps) => (
  <header className='page-heading'>
    <h1>
      {title}
      <span className='ink-dot' aria-hidden>
        .
      </span>
    </h1>
    {description && <p>{description}</p>}
  </header>
);

export default PageHeading;
