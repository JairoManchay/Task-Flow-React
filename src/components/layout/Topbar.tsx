import { CheckSquare } from "lucide-react";

export function Topbar() {
  return (
    <header className="flex items-center gap-2 border-b border-gray-200 bg-white px-4 py-3 md:hidden">
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
        <CheckSquare size={16} />
      </div>
      <span className="text-base font-semibold text-gray-900">TaskFlow</span>
    </header>
  );
}
