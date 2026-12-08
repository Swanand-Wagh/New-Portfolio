import { HTMLAttributes } from 'react';

const Container = ({
  className = '',
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div className={`site-width page-shell ${className}`} {...props} />
);

export default Container;
