export default function RoleSwitcher({ role, setRole }) {
  return (
    <div className="flex items-center gap-2">

      <label className="font-semibold text-white">
        Role:
      </label>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="p-2 rounded-lg border appearance-none
                   bg-gray-800 text-white
                   border-gray-600
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="viewer" className="bg-gray-800 text-white">
          Viewer
        </option>
        <option value="admin" className="bg-gray-800 text-white">
          Admin
        </option>
      </select>

    </div>
  );
}