type Props = {
  className?: string;
  children: React.ReactNode;
};

export const Container = ({ className = "", children }: Props) => (
  <div
    className={`mx-auto max-w-7xl px-6 md:px-10 pb-16 md:pb-24 ${className}`}>
    {children}
  </div>
);
