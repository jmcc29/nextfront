"use client";

import { useState } from "react";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";

export type ProjectPayload = {
  code: string;
  name: string;
  description?: string;
};

export default function ProjectForm({
  initial,
  mode = "edit",
  onSubmit,
  onCancel,
  busy = false,
}: {
  initial?: Partial<ProjectPayload>;
  mode?: "create" | "edit";
  onSubmit: (values: ProjectPayload) => void | Promise<void>;
  onCancel?: () => void;
  busy?: boolean;
}) {
  const [form, setForm] = useState<ProjectPayload>({
    code: initial?.code ?? "",
    name: initial?.name ?? "",
    description: initial?.description ?? "",
  });

  const change = (k: keyof ProjectPayload, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    if (!form.code.trim() || !form.name.trim()) return;
    await onSubmit({
      code: form.code.trim(),
      name: form.name.trim(),
      description: form.description?.trim() || "",
    });
  };

  return (
    <div className="space-y-3">
      <Input
        label="Código"
        placeholder="crm"
        value={form.code}
        onValueChange={(v) => change("code", v)}
        isDisabled={mode === "edit"}
      />
      <Input
        label="Nombre"
        placeholder="Proyecto CRM"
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
          {mode === "edit" ? "Guardar cambios" : "Crear proyecto"}
        </Button>
      </div>
    </div>
  );
}
