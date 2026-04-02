export default function RoleSwitcher({ role, setRole }) {
  return (
    <div className="mb-4">
      <label className="mr-2 font-semibold">Role:</label>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="p-2 border rounded"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}