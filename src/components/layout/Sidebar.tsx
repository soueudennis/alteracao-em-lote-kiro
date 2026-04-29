import { FileText, FileSignature, Calendar, FolderOpen, BarChart2 } from 'lucide-react'

const navItems = [
  { label: 'Processos', icon: FileText, active: true },
  { label: 'Contratos', icon: FileSignature, active: false },
  { label: 'Audiências', icon: Calendar, active: false },
  { label: 'Documentos', icon: FolderOpen, active: false },
  { label: 'Relatórios', icon: BarChart2, active: false },
]

export function Sidebar() {
  return (
    <aside className="w-60 min-h-screen bg-neutral-900 flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-neutral-700">
        <span className="text-white font-bold text-lg tracking-tight">Projuris</span>
        <span className="text-primary-light font-bold text-lg tracking-tight ml-1">Empresas</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3">
        {navItems.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            className={[
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium mb-1 transition-colors',
              active
                ? 'bg-primary text-white'
                : 'text-neutral-400 hover:bg-neutral-800 hover:text-white',
            ].join(' ')}
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </button>
        ))}
      </nav>
    </aside>
  )
}
