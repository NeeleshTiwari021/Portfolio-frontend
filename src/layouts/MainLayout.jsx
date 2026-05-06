export default function MainLayout({ children }) {
  return (
    <div className="bg-white dark:bg-black text-black dark:text-white transition-all duration-500">
      {children}
    </div>
  );
}