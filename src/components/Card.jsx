export const Card = ({ children,className }) => {
  return (
    <div className={`w-full bg-white p-8 rounded-lg shadow-lg ${className}`}>
      {children}
    </div>
  );
};
