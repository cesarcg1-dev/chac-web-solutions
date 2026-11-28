import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Send } from 'lucide-react';
import { CONTACT_INTEGRATION_CONFIG, SERVICES } from '../data/studioData';

interface ContactViewProps {
  preselectedService: string;
}

interface QuoteFormState {
  nombre: string;
  empresa: string;
  telefono: string;
  correo: string;
  tipoServicio: string;
  descripcion: string;
}

type FormErrors = Partial<Record<keyof QuoteFormState, string>>;

export const ContactView: React.FC<ContactViewProps> = ({ preselectedService }) => {
  const [form, setForm] = useState<QuoteFormState>({
    nombre: '',
    empresa: '',
    telefono: '',
    correo: '',
    tipoServicio: preselectedService || SERVICES[0].title,
    descripcion: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedPayload, setPreparedPayload] = useState<QuoteFormState | null>(null);
  const [copiedPayload, setCopiedPayload] = useState(false);

  const [waTopic, setWaTopic] = useState(preselectedService || SERVICES[0].title);
  const [waNote, setWaNote] = useState('');
  const [waConfigNotice, setWaConfigNotice] = useState(false);
  const [copiedWaText, setCopiedWaText] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, tipoServicio: preselectedService }));
      setWaTopic(preselectedService);
      setPreparedPayload(null);
    }
  }, [preselectedService]);

  const validate = (state: QuoteFormState): FormErrors => {
    const next: FormErrors = {};
    if (!state.nombre.trim()) next.nombre = 'Ingresa tu nombre completo.';
    if (!state.empresa.trim()) next.empresa = 'Indica el nombre de tu negocio o empresa.';

    const digits = state.telefono.replace(/\D/g, '');
    if (!state.telefono.trim()) {
      next.telefono = 'Ingresa un teléfono de contacto.';
    } else if (digits.length < 8) {
      next.telefono = 'Ingresa al menos 8 dígitos válidos.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!state.correo.trim()) {
      next.correo = 'Ingresa tu correo electrónico.';
    } else if (!emailRegex.test(state.correo.trim())) {
      next.correo = 'Verifica el formato del correo electrónico.';
    }

    if (!state.tipoServicio.trim()) next.tipoServicio = 'Selecciona un tipo de servicio.';
    if (state.descripcion.trim().length < 12) {
      next.descripcion = 'Describe brevemente tu proyecto o necesidad (mínimo 12 caracteres).';
    }
    return next;
  };

  const handleFieldChange = (field: keyof QuoteFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedPayload(null);
      return;
    }

    // Interfaz preparada para integrar posteriormente el envío real al endpoint configurado.
    // No se simula un envío exitoso ni se muestran confirmaciones falsas.
    setErrors({});
    setPreparedPayload({ ...form });
  };

  const buildWhatsappDraft = () => {
    const lines = [
      'Hola, me gustaría solicitar información con Chac Web Solutions.',
      `Servicio de interés: ${waTopic}.`,
      waNote.trim() ? `Detalle: ${waNote.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleWhatsAppAction = () => {
    const phone = CONTACT_INTEGRATION_CONFIG.whatsappPhoneE164.trim();
    const text = encodeURIComponent(buildWhatsappDraft());
    if (phone) {
      window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener,noreferrer');
      setWaConfigNotice(false);
    } else {
      setWaConfigNotice(true);
    }
  };

  const copyPayloadText = async () => {
    if (!preparedPayload) return;
    const summary = [
      'Solicitud de cotización — Chac Web Solutions',
      `Nombre: ${preparedPayload.nombre}`,
      `Empresa: ${preparedPayload.empresa}`,
      `Teléfono: ${preparedPayload.telefono}`,
      `Correo: ${preparedPayload.correo}`,
      `Servicio: ${preparedPayload.tipoServicio}`,
      `Descripción: ${preparedPayload.descripcion}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedPayload(true);
      setTimeout(() => setCopiedPayload(false), 1800);
    } catch {
      setCopiedPayload(false);
    }
  };

  const copyWhatsappDraft = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsappDraft());
      setCopiedWaText(true);
      setTimeout(() => setCopiedWaText(false), 1800);
    } catch {
      setCopiedWaText(false);
    }
  };

  return (
    <section className="py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4 pb-10 border-b border-[#E8D9C5]">
          <p className="text-xs font-mono text-[#347F9D]">Canales de atención</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#43352F] tracking-tight [text-wrap:balance]">
            Inicia una conversación o solicita tu cotización
          </h1>
          <p className="text-base text-[#292725]/80 leading-relaxed">
            Elige contacto directo por WhatsApp o completa el formulario con los datos de tu
            proyecto para preparar el alcance inicial.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Vía 1: WhatsApp directo */}
          <div className="lg:col-span-5 bg-[#FFFDF8] border border-[#E8D9C5] rounded-xl p-6 sm:p-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-mono text-[#78866A]">Vía directa</p>
              <h2 className="font-display font-semibold text-2xl text-[#43352F]">
                WhatsApp directo
              </h2>
              <p className="text-sm text-[#292725]/80 leading-relaxed">
                Prepara tu mensaje con el servicio que te interesa y abre la conversación directa
                cuando el número comercial esté enlazado.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="wa-topic"
                  className="block text-xs font-medium text-[#43352F] mb-1.5"
                >
                  Servicio de interés
                </label>
                <select
                  id="wa-topic"
                  value={waTopic}
                  onChange={(e) => setWaTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D9C5] bg-[#F7F1E8] text-sm text-[#292725] focus:outline-none focus:border-[#173B53]"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.number} {s.title}
                    </option>
                  ))}
                  {preselectedService &&
                    !SERVICES.some((s) => s.title === preselectedService) && (
                      <option value={preselectedService}>{preselectedService}</option>
                    )}
                  <option value="Proyecto personalizado / Varios servicios">
                    Proyecto personalizado / Varios servicios
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="wa-note"
                  className="block text-xs font-medium text-[#43352F] mb-1.5"
                >
                  Mensaje breve (opcional)
                </label>
                <textarea
                  id="wa-note"
                  rows={3}
                  value={waNote}
                  onChange={(e) => setWaNote(e.target.value)}
                  placeholder="Ej. Necesitamos catálogo en línea para nuestro negocio..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D9C5] bg-[#F7F1E8] text-sm text-[#292725] placeholder:text-[#43352F]/45 focus:outline-none focus:border-[#173B53]"
                />
              </div>

              <button
                type="button"
                onClick={handleWhatsAppAction}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#78866A] text-[#FFFDF8] text-sm font-medium hover:bg-[#667359] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Iniciar conversación por WhatsApp
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </button>
            </div>

            {waConfigNotice && (
              <div
                role="status"
                className="p-4 rounded-lg border border-[#B5A18C] bg-[#F7F1E8] space-y-3 text-xs text-[#43352F]"
              >
                <p className="font-semibold">
                  Canal WhatsApp preparado para enlace comercial
                </p>
                <p className="text-[#292725]/80 leading-relaxed">
                  No se muestra un número ficticio. Para activar la apertura automática, configura
                  el número oficial en{' '}
                  <code className="font-mono text-[#173B53]">whatsappPhoneE164</code>. Mientras
                  tanto, puedes copiar el borrador generado:
                </p>
                <pre className="p-3 rounded bg-[#FFFDF8] border border-[#E8D9C5] text-[11px] font-mono whitespace-pre-wrap text-[#292725]">
                  {buildWhatsappDraft()}
                </pre>
                <button
                  type="button"
                  onClick={copyWhatsappDraft}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#173B53] text-[#173B53] font-medium hover:bg-[#173B53] hover:text-[#FFFDF8] transition-colors"
                >
                  {copiedWaText ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedWaText ? 'Borrador copiado' : 'Copiar mensaje'}
                </button>
              </div>
            )}
          </div>

          {/* Vía 2: Formulario de cotización */}
          <div className="lg:col-span-7 bg-[#FFFDF8] border border-[#E8D9C5] rounded-xl p-6 sm:p-8">
            <div className="space-y-2 pb-6 border-b border-[#E8D9C5]">
              <p className="text-xs font-mono text-[#347F9D]">Formulario estructurado</p>
              <h2 className="font-display font-semibold text-2xl text-[#43352F]">
                Formulario de cotización
              </h2>
              <p className="text-sm text-[#292725]/80">
                Campos validados y preparados para conectar con el envío real del sitio.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="q-nombre"
                    className="block text-xs font-medium text-[#43352F] mb-1.5"
                  >
                    Nombre
                  </label>
                  <input
                    id="q-nombre"
                    type="text"
                    value={form.nombre}
                    onChange={(e) => handleFieldChange('nombre', e.target.value)}
                    placeholder="Tu nombre"
                    aria-invalid={Boolean(errors.nombre)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D9C5] bg-[#F7F1E8] text-sm text-[#292725] placeholder:text-[#43352F]/45 focus:outline-none focus:border-[#173B53]"
                  />
                  {errors.nombre && (
                    <p className="text-xs text-[#C76F4B] mt-1">{errors.nombre}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="q-empresa"
                    className="block text-xs font-medium text-[#43352F] mb-1.5"
                  >
                    Empresa
                  </label>
                  <input
                    id="q-empresa"
                    type="text"
                    value={form.empresa}
                    onChange={(e) => handleFieldChange('empresa', e.target.value)}
                    placeholder="Nombre de tu negocio"
                    aria-invalid={Boolean(errors.empresa)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D9C5] bg-[#F7F1E8] text-sm text-[#292725] placeholder:text-[#43352F]/45 focus:outline-none focus:border-[#173B53]"
                  />
                  {errors.empresa && (
                    <p className="text-xs text-[#C76F4B] mt-1">{errors.empresa}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="q-telefono"
                    className="block text-xs font-medium text-[#43352F] mb-1.5"
                  >
                    Teléfono
                  </label>
                  <input
                    id="q-telefono"
                    type="tel"
                    value={form.telefono}
                    onChange={(e) => handleFieldChange('telefono', e.target.value)}
                    placeholder="10 dígitos"
                    aria-invalid={Boolean(errors.telefono)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D9C5] bg-[#F7F1E8] text-sm text-[#292725] placeholder:text-[#43352F]/45 focus:outline-none focus:border-[#173B53] tabular-nums"
                  />
                  {errors.telefono && (
                    <p className="text-xs text-[#C76F4B] mt-1">{errors.telefono}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="q-correo"
                    className="block text-xs font-medium text-[#43352F] mb-1.5"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="q-correo"
                    type="email"
                    value={form.correo}
                    onChange={(e) => handleFieldChange('correo', e.target.value)}
                    placeholder="nombre@tuempresa.com"
                    aria-invalid={Boolean(errors.correo)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D9C5] bg-[#F7F1E8] text-sm text-[#292725] placeholder:text-[#43352F]/45 focus:outline-none focus:border-[#173B53]"
                  />
                  {errors.correo && (
                    <p className="text-xs text-[#C76F4B] mt-1">{errors.correo}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="q-servicio"
                  className="block text-xs font-medium text-[#43352F] mb-1.5"
                >
                  Tipo de servicio
                </label>
                <select
                  id="q-servicio"
                  value={form.tipoServicio}
                  onChange={(e) => handleFieldChange('tipoServicio', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D9C5] bg-[#F7F1E8] text-sm text-[#292725] focus:outline-none focus:border-[#173B53]"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.number} {s.title}
                    </option>
                  ))}
                  {preselectedService &&
                    !SERVICES.some((s) => s.title === preselectedService) && (
                      <option value={preselectedService}>{preselectedService}</option>
                    )}
                  <option value="Solución integral / Varios servicios">
                    Solución integral / Varios servicios
                  </option>
                </select>
                {errors.tipoServicio && (
                  <p className="text-xs text-[#C76F4B] mt-1">{errors.tipoServicio}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="q-descripcion"
                  className="block text-xs font-medium text-[#43352F] mb-1.5"
                >
                  Descripción del proyecto
                </label>
                <textarea
                  id="q-descripcion"
                  rows={4}
                  value={form.descripcion}
                  onChange={(e) => handleFieldChange('descripcion', e.target.value)}
                  placeholder="Cuéntanos qué vende o hace tu negocio y qué necesitas resolver primero..."
                  aria-invalid={Boolean(errors.descripcion)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D9C5] bg-[#F7F1E8] text-sm text-[#292725] placeholder:text-[#43352F]/45 focus:outline-none focus:border-[#173B53]"
                />
                {errors.descripcion && (
                  <p className="text-xs text-[#C76F4B] mt-1">{errors.descripcion}</p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#43352F]/70">
                  Validación lista para conectar con{' '}
                  <code className="font-mono text-[#173B53]">
                    {CONTACT_INTEGRATION_CONFIG.quoteEndpoint}
                  </code>
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#173B53] text-[#FFFDF8] text-sm font-medium hover:bg-[#12364A] transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" />
                  Preparar solicitud
                </button>
              </div>
            </form>

            {/* Estado honesto: interfaz validada y preparada sin simular envío */}
            {preparedPayload && (
              <div
                role="status"
                className="mt-6 p-5 rounded-xl border border-[#347F9D] bg-[#F7F1E8] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display font-semibold text-base text-[#12364A]">
                    Datos validados y listos para integración de envío
                  </h3>
                  <span className="text-xs font-mono text-[#347F9D]">
                    Sin envío simulado
                  </span>
                </div>
                <p className="text-xs text-[#292725]/80 leading-relaxed">
                  Tu solicitud fue validada correctamente en la interfaz, pero aún no se conecta
                  un servidor de envío definitivo. Aquí tienes el paquete estructurado listo para
                  transmitirse a <code className="font-mono">{CONTACT_INTEGRATION_CONFIG.quoteEndpoint}</code>:
                </p>
                <pre className="p-3.5 rounded-lg bg-[#FFFDF8] border border-[#E8D9C5] text-xs font-mono text-[#292725] overflow-x-auto">
                  {JSON.stringify(preparedPayload, null, 2)}
                </pre>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={copyPayloadText}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#173B53] text-[#FFFDF8] text-xs font-medium hover:bg-[#12364A] transition-colors"
                  >
                    {copiedPayload ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Resumen copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar resumen de solicitud
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreparedPayload(null)}
                    className="px-3.5 py-2 rounded-lg border border-[#B5A18C] text-xs font-medium text-[#43352F] hover:border-[#43352F] transition-colors"
                  >
                    Seguir editando
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
