"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions";

const initialState: ContactState = { status: "idle", message: "" };

const inputClass =
  "w-full rounded-xl border border-tide bg-abyss/60 px-4 py-3 text-foam placeholder:text-mist/50 outline-none transition-colors focus:border-sonar focus:ring-1 focus:ring-sonar/50";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);

  if (state.status === "success") {
    return (
      <div className="flex h-full min-h-72 flex-col items-center justify-center rounded-2xl border border-sonar/40 bg-navy/60 p-10 text-center">
        <span aria-hidden="true" className="text-5xl">
          ⚓
        </span>
        <h3 className="font-display mt-4 text-2xl font-semibold text-foam">
          ¡Mensaje a bordo!
        </h3>
        <p className="mt-2 max-w-sm text-mist">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      {/* Honeypot antispam: oculto para humanos */}
      <input
        type="text"
        name="puerto"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className="mb-1.5 block text-sm font-medium text-foam">
            Nombre *
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            placeholder="Juan Pérez"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foam">
            Correo *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="juan@tuempresa.mx"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="empresa" className="mb-1.5 block text-sm font-medium text-foam">
            Empresa
          </label>
          <input
            id="empresa"
            name="empresa"
            type="text"
            placeholder="Tu Empresa S.A."
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="tipo" className="mb-1.5 block text-sm font-medium text-foam">
            Tipo de proyecto
          </label>
          <select id="tipo" name="tipo" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Selecciona una opción
            </option>
            <option value="web">Desarrollo web</option>
            <option value="movil">App móvil</option>
            <option value="medida">Software a la medida</option>
            <option value="cloud">Cloud & DevOps</option>
            <option value="diseno">Diseño UI/UX</option>
            <option value="consultoria">Consultoría digital</option>
            <option value="otro">Otro</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="mensaje" className="mb-1.5 block text-sm font-medium text-foam">
          Cuéntanos tu idea *
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
          placeholder="Quiero construir..."
          className={`${inputClass} resize-y`}
        />
      </div>

      {state.status === "error" && (
        <p role="alert" className="rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-300">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-brass px-7 py-4 text-base font-bold text-abyss transition-all hover:bg-brass-light disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Izando velas..." : "Enviar mensaje →"}
      </button>
    </form>
  );
}
