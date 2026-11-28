import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, ShoppingCart, X } from 'lucide-react';
import { ProjectItem, PROJECTS } from '../data/studioData';

interface ProjectModalProps {
  projectId: string | null;
  onClose: () => void;
  onRequestSimilar: (projectName: string) => void;
}

const InteractiveWoodMockup: React.FC = () => {
  const [woodFilter, setWoodFilter] = useState<'Todas' | 'Nogal' | 'Roble' | 'Parota'>('Todas');
  const [selectedFormat, setSelectedFormat] = useState<'2.40 × 1.22 m' | '3.00 × 1.22 m'>(
    '2.40 × 1.22 m'
  );
  const [quoteList, setQuoteList] = useState<string[]>(['Tablero Nogal Americano']);

  const items = [
    { name: 'Tablero Nogal Americano', species: 'Nogal', thickness: '18 mm', finish: 'Aceite mate' },
    { name: 'Duela Roble Europeo', species: 'Roble', thickness: '20 mm', finish: 'Cepillado natural' },
    { name: 'Cubierta Parota Sólida', species: 'Parota', thickness: '38 mm', finish: 'Sellador natural' },
    { name: 'Chapa Enchapada Nogal', species: 'Nogal', thickness: '15 mm', finish: 'Poros abiertos' },
  ].filter((item) => woodFilter === 'Todas' || item.species === woodFilter);

  const toggleQuote = (name: string) => {
    setQuoteList((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  return (
    <div className="border border-[#E8D9C5] rounded-lg bg-[#F7F1E8] overflow-hidden">
      <div className="bg-[#43352F] text-[#FFFDF8] px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <span className="font-display font-semibold tracking-wide text-sm">
          16Wood · Catálogo Comercial
        </span>
        <div className="flex items-center gap-4 text-xs text-[#E8D9C5]">
          <span>Formato: {selectedFormat}</span>
          <span className="font-mono tabular-nums">
            Lista: {quoteList.length} selección(es)
          </span>
        </div>
      </div>

      <div className="p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(['Todas', 'Nogal', 'Roble', 'Parota'] as const).map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setWoodFilter(sp)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  woodFilter === sp
                    ? 'bg-[#43352F] text-[#FFFDF8]'
                    : 'bg-[#FFFDF8] text-[#43352F] border border-[#E8D9C5]'
                }`}
              >
                {sp}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            {(['2.40 × 1.22 m', '3.00 × 1.22 m'] as const).map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setSelectedFormat(fmt)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-mono tabular-nums transition-colors ${
                  selectedFormat === fmt
                    ? 'bg-[#C76F4B] text-[#FFFDF8]'
                    : 'bg-[#FFFDF8] text-[#43352F] border border-[#E8D9C5]'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {items.map((item) => {
            const added = quoteList.includes(item.name);
            return (
              <div
                key={item.name}
                className="bg-[#FFFDF8] border border-[#E8D9C5] rounded-lg p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="text-xs text-[#43352F]/65">
                    {item.species} · {item.thickness}
                  </p>
                  <h4 className="font-display font-semibold text-base text-[#43352F] mt-0.5">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#292725]/75 mt-1">
                    Acabado: {item.finish} · {selectedFormat}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleQuote(item.name)}
                  className={`px-3 py-2 rounded-md text-xs font-medium transition-colors text-center ${
                    added
                      ? 'bg-[#78866A] text-[#FFFDF8]'
                      : 'border border-[#B5A18C] text-[#43352F] hover:border-[#43352F]'
                  }`}
                >
                  {added ? 'En lista de cotización' : 'Agregar a cotización'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const InteractiveMachineryMockup: React.FC = () => {
  const [cat, setCat] = useState<'Todas' | 'CNC' | 'Corte' | 'Compresión'>('Todas');
  const [selectedId, setSelectedId] = useState('cnc-v40');

  const machines = [
    {
      id: 'cnc-v40',
      name: 'Centro de Maquinado Vertical V40',
      category: 'CNC',
      power: '15 HP',
      area: '1020 × 540 mm',
      condition: 'Equipo disponible',
    },
    {
      id: 'corte-f2',
      name: 'Cortadora Láser Fibra F2',
      category: 'Corte',
      power: '3000 W',
      area: '3000 × 1500 mm',
      condition: 'Bajo pedido',
    },
    {
      id: 'comp-t10',
      name: 'Compresor Industrial Tornillo T10',
      category: 'Compresión',
      power: '20 HP',
      area: '125 PSI continuo',
      condition: 'Equipo disponible',
    },
  ].filter((m) => cat === 'Todas' || m.category === cat);

  const selected = machines.find((m) => m.id === selectedId) ?? machines[0];

  return (
    <div className="border border-[#E8D9C5] rounded-lg bg-[#F7F1E8] overflow-hidden">
      <div className="bg-[#173B53] text-[#FFFDF8] px-5 py-3 flex items-center justify-between gap-3">
        <span className="font-display font-semibold text-sm">
          Máquina Útil · Marketplace Industrial
        </span>
        <span className="text-xs text-[#82C4D9]">Catálogo B2B demostrativo</span>
      </div>

      <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-7 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(['Todas', 'CNC', 'Corte', 'Compresión'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  cat === c
                    ? 'bg-[#173B53] text-[#FFFDF8]'
                    : 'bg-[#FFFDF8] text-[#43352F] border border-[#E8D9C5]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {machines.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`w-full text-left p-3.5 rounded-lg border transition-colors ${
                  selected?.id === m.id
                    ? 'bg-[#FFFDF8] border-[#173B53]'
                    : 'bg-[#FFFDF8]/70 border-[#E8D9C5] hover:border-[#B5A18C]'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-[#347F9D] font-mono">
                  <span>{m.category}</span>
                  <span>{m.power}</span>
                </div>
                <p className="font-display font-semibold text-sm text-[#43352F] mt-1">
                  {m.name}
                </p>
              </button>
            ))}
          </div>
        </div>

        {selected && (
          <div className="md:col-span-5 bg-[#FFFDF8] border border-[#E8D9C5] rounded-lg p-4 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs font-mono text-[#347F9D]">Ficha técnica</p>
              <h4 className="font-display font-semibold text-base text-[#43352F]">
                {selected.name}
              </h4>
              <dl className="space-y-2 text-xs pt-2 border-t border-[#E8D9C5]">
                <div className="flex justify-between">
                  <dt className="text-[#43352F]/70">Categoría</dt>
                  <dd className="font-medium text-[#43352F]">{selected.category}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#43352F]/70">Capacidad</dt>
                  <dd className="font-mono tabular-nums text-[#43352F]">{selected.power}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#43352F]/70">Área / Presión</dt>
                  <dd className="font-mono tabular-nums text-[#43352F]">{selected.area}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#43352F]/70">Disponibilidad</dt>
                  <dd className="text-[#78866A] font-medium">{selected.condition}</dd>
                </div>
              </dl>
            </div>
            <div className="text-[11px] text-[#43352F]/70 bg-[#F7F1E8] p-2.5 rounded border border-[#E8D9C5]">
              Ejemplo de interfaz para consulta técnica y solicitud directa al vendedor.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const InteractiveMttoMockup: React.FC = () => {
  const [tickets, setTickets] = useState([
    { id: 'MT-201', area: 'Planta Norte · Bomba P2', priority: 'Alta', status: 'Pendiente' },
    { id: 'MT-202', area: 'Almacén · Montacargas 04', priority: 'Media', status: 'En atención' },
    { id: 'MT-203', area: 'Nave B · Tablero eléctrico', priority: 'Normal', status: 'Resuelto' },
  ]);

  const cycleStatus = (id: string) => {
    const order = ['Pendiente', 'En atención', 'Resuelto'];
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = order[(order.indexOf(t.status) + 1) % order.length];
        return { ...t, status: next };
      })
    );
  };

  return (
    <div className="border border-[#E8D9C5] rounded-lg bg-[#F7F1E8] overflow-hidden">
      <div className="bg-[#292725] text-[#FFFDF8] px-5 py-3 flex items-center justify-between">
        <span className="font-display font-semibold text-sm">
          MTTO Mex · Gestión de Solicitudes
        </span>
        <span className="text-xs text-[#A8B79A]">Haz clic en el estado para actualizar</span>
      </div>

      <div className="p-5 space-y-3">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="bg-[#FFFDF8] border border-[#E8D9C5] rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2 text-xs text-[#43352F]/70">
                <span className="font-mono text-[#347F9D] tabular-nums">{ticket.id}</span>
                <span aria-hidden="true">·</span>
                <span>Prioridad {ticket.priority}</span>
              </div>
              <p className="font-display font-medium text-sm text-[#43352F] mt-0.5">
                {ticket.area}
              </p>
            </div>
            <button
              type="button"
              onClick={() => cycleStatus(ticket.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors self-start sm:self-center ${
                ticket.status === 'Resuelto'
                  ? 'bg-[#78866A] text-[#FFFDF8]'
                  : ticket.status === 'En atención'
                    ? 'bg-[#347F9D] text-[#FFFDF8]'
                    : 'bg-[#C76F4B] text-[#FFFDF8]'
              }`}
            >
              {ticket.status}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const InteractiveTodoMockup: React.FC = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Confirmar lista de proveedores semanales', owner: 'Compras', done: true },
    { id: 2, title: 'Actualizar inventario de sucursal centro', owner: 'Almacén', done: false },
    { id: 3, title: 'Enviar cotizaciones pendientes de martes', owner: 'Ventas', done: false },
    { id: 4, title: 'Programar revisión técnica de unidades', owner: 'Operaciones', done: true },
  ]);

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <div className="border border-[#E8D9C5] rounded-lg bg-[#F7F1E8] overflow-hidden">
      <div className="bg-[#12364A] text-[#FFFDF8] px-5 py-3 flex items-center justify-between">
        <span className="font-display font-semibold text-sm">
          To-Do-F1 · Seguimiento Operativo
        </span>
        <span className="font-mono text-xs text-[#82C4D9] tabular-nums">
          {completedCount}/{tasks.length} completadas
        </span>
      </div>

      <div className="p-5 space-y-2.5">
        {tasks.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={() => toggleTask(task.id)}
            className="w-full text-left bg-[#FFFDF8] border border-[#E8D9C5] rounded-lg px-4 py-3 flex items-center justify-between gap-3 hover:border-[#347F9D] transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 transition-colors ${
                  task.done
                    ? 'bg-[#83A94B] border-[#83A94B] text-[#FFFDF8]'
                    : 'border-[#B5A18C] bg-[#FFFDF8]'
                }`}
              >
                {task.done && <Check className="w-3.5 h-3.5" />}
              </span>
              <span
                className={`text-sm truncate ${
                  task.done ? 'line-through text-[#43352F]/55' : 'text-[#43352F] font-medium'
                }`}
              >
                {task.title}
              </span>
            </div>
            <span className="text-xs text-[#347F9D] font-mono shrink-0">{task.owner}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const InteractiveRutaMockup: React.FC = () => {
  const [category, setCategory] = useState<'Todos' | 'Suspensión' | 'Iluminación' | 'Carga'>('Todos');
  const [cart, setCart] = useState<string[]>([]);

  const products = [
    { name: 'Kit Amortiguadores Heavy Duty', cat: 'Suspensión', fit: 'Pick-up 4x4' },
    { name: 'Barra LED Curva 42"', cat: 'Iluminación', fit: 'Universal 12V/24V' },
    { name: 'Canastilla Techo Aluminio', cat: 'Carga', fit: 'SUV / Cabina doble' },
    { name: 'Faros Auxiliares Ámbar', cat: 'Iluminación', fit: 'Defensa delantera' },
  ].filter((p) => category === 'Todos' || p.cat === category);

  const toggleCart = (name: string) => {
    setCart((prev) => (prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name]));
  };

  return (
    <div className="border border-[#E8D9C5] rounded-lg bg-[#F7F1E8] overflow-hidden">
      <div className="bg-[#292725] text-[#FFFDF8] px-5 py-3 flex items-center justify-between">
        <span className="font-display font-semibold text-sm">
          RUTA 4X4 · Tienda de Accesorios
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D6A94D] tabular-nums">
          <ShoppingCart className="w-3.5 h-3.5" />
          {cart.length} en carrito
        </span>
      </div>

      <div className="p-5 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {(['Todos', 'Suspensión', 'Iluminación', 'Carga'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                category === c
                  ? 'bg-[#C76F4B] text-[#FFFDF8]'
                  : 'bg-[#FFFDF8] text-[#43352F] border border-[#E8D9C5]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {products.map((p) => {
            const inCart = cart.includes(p.name);
            return (
              <div
                key={p.name}
                className="bg-[#FFFDF8] border border-[#E8D9C5] rounded-lg p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="text-xs text-[#43352F]/65">
                    {p.cat} · {p.fit}
                  </p>
                  <h4 className="font-display font-semibold text-sm text-[#43352F] mt-1">
                    {p.name}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => toggleCart(p.name)}
                  className={`px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                    inCart
                      ? 'bg-[#292725] text-[#FFFDF8]'
                      : 'bg-[#F7F1E8] text-[#43352F] border border-[#E8D9C5] hover:border-[#43352F]'
                  }`}
                >
                  {inCart ? 'Agregado al pedido' : 'Agregar accesorio'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const renderInteractiveMockup = (project: ProjectItem) => {
  switch (project.id) {
    case '16wood':
      return <InteractiveWoodMockup />;
    case 'maquina-util':
      return <InteractiveMachineryMockup />;
    case 'mtto-mex':
      return <InteractiveMttoMockup />;
    case 'to-do-f1':
      return <InteractiveTodoMockup />;
    case 'ruta-4x4':
      return <InteractiveRutaMockup />;
    default:
      return null;
  }
};

export const ProjectModal: React.FC<ProjectModalProps> = ({
  projectId,
  onClose,
  onRequestSimilar,
}) => {
  const [tab, setTab] = useState<'interactivo' | 'visual'>('interactivo');
  const project = PROJECTS.find((p) => p.id === projectId) ?? null;

  useEffect(() => {
    setTab('interactivo');
  }, [projectId]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#292725]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFFDF8] border border-[#E8D9C5] rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del modal */}
        <div className="sticky top-0 z-10 bg-[#FFFDF8] border-b border-[#E8D9C5] px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#43352F]/70 mb-1">
              <span>{project.solutionType}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#78866A]">{project.status}</span>
            </div>
            <h2
              id="project-modal-title"
              className="font-display font-bold text-2xl text-[#43352F]"
            >
              {project.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista previa"
            className="w-10 h-10 rounded-lg border border-[#E8D9C5] flex items-center justify-center text-[#43352F] hover:border-[#43352F] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-base text-[#292725]/85 max-w-xl">
              {project.description}
            </p>

            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F7F1E8] border border-[#E8D9C5] self-start shrink-0">
              <button
                type="button"
                onClick={() => setTab('interactivo')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  tab === 'interactivo'
                    ? 'bg-[#FFFDF8] text-[#12364A] border border-[#E8D9C5]'
                    : 'text-[#43352F]/75 hover:text-[#12364A]'
                }`}
              >
                Maqueta interactiva
              </button>
              <button
                type="button"
                onClick={() => setTab('visual')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  tab === 'visual'
                    ? 'bg-[#FFFDF8] text-[#12364A] border border-[#E8D9C5]'
                    : 'text-[#43352F]/75 hover:text-[#12364A]'
                }`}
              >
                Presentación visual
              </button>
            </div>
          </div>

          {tab === 'interactivo' ? (
            renderInteractiveMockup(project)
          ) : (
            <div className="rounded-lg overflow-hidden border border-[#E8D9C5] bg-[#E8D9C5]">
              <img
                src={project.image}
                alt={`Presentación visual de ${project.name}`}
                referrerPolicy="no-referrer"
                className="w-full max-h-[460px] object-cover"
              />
            </div>
          )}

          <div className="pt-4 border-t border-[#E8D9C5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#43352F]/70">
              Proyecto de muestra comercial ({project.status}). Podemos adaptar esta arquitectura
              para tu negocio.
            </p>
            <button
              type="button"
              onClick={() => onRequestSimilar(project.name)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#173B53] text-[#FFFDF8] text-sm font-medium hover:bg-[#12364A] transition-colors whitespace-nowrap shrink-0"
            >
              Cotizar una solución similar
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
