export default function AdminFooter() {
  return (
    <footer className="admin-footer bg-gray-800 text-white p-4 mt-6 text-center rounded">
      <p className="text-sm">© {new Date().getFullYear()} React Front Admin Panel</p>
    </footer>
  );
}
