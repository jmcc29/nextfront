"use client";

import { useState } from "react";
import { Input } from "@heroui/input";
import { Textarea } from "@heroui/input";
import { Button } from "@heroui/button";

export type OrgPayload = {
  code: string;
  name: string;
  description: string;
};

export default function OrgForm({
  initial,
  mode = "create",
  onSubmit,
  onCancel,
  busy = false,
}: {
  initial?: Partial<OrgPayload>;
  mode?: "create" | "edit";
  onSubmit: (values: OrgPayload) => void | Promise<void>;
  onCancel?: () => void;
  busy?: boolean;
}) {
  const [form, setForm] = useState<OrgPayload>({
    code: initial?.code ?? "",
    name: initial?.name ?? "",
    description: initial?.description ?? "",
  });

  const change = (k: keyof OrgPayload, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    // validación mínima
    if (!form.code.trim() || !form.name.trim()) return;
    await onSubmit({
      code: form.code.trim(),
      name: form.name.trim(),
      description: form.description.trim(),
    });
  };

  return (
    <div className="space-y-3">
      <Input
        label="Código"
        placeholder="alpha"
        value={form.code}
        onValueChange={(v) => change("code", v)}
        isDisabled={mode === "edit"}   // no permitimos cambiar el code al editar
      />
      <Input
        label="Nombre"
        placeholder="Organización Alpha"
        value={form.name}
        onValueChange={(v) => change("name", v)}
      />
      <Textarea
        label="Descripción"
        placeholder="Descripción breve…"
        value={form.description}
        onValueChange={(v) => change("description", v)}
      />

      <div className="flex gap-2 pt-1">
        {onCancel && (
          <Button variant="flat" onPress={onCancel} isDisabled={busy}>
            Cancelar
          </Button>
        )}
        <Button onPress={submit} isLoading={busy}>
          {mode === "edit" ? "Guardar cambios" : "Crear organización"}
        </Button>
      </div>
    </div>
  );
}
