export const Button = ({ className,children }) => {
  return (
    <buton
      className={`px-4 py-2 text-white text-center font-semibold rounded-md mb-4 cursor-pointer ${className}`}
    >
      {children}
    </buton>
  );
};
