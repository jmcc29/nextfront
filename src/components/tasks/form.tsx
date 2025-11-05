"use client";

import { useState } from "react";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { Select, SelectItem } from "@heroui/select";

export type TaskPayload = {
  taskNumber: number;
  title: string;
  description?: string;
  assignedTo?: string;
  status: "pending" | "in_progress" | "completed";
};

const STATUS = [
  { key: "pending", label: "Pendiente" },
  { key: "in_progress", label: "En progreso" },
  { key: "completed", label: "Completada" },
] as const;

export default function TaskForm({
  initial,
  mode = "edit",
  onSubmit,
  onCancel,
  busy = false,
}: {
  initial?: Partial<TaskPayload>;
  mode?: "create" | "edit";
  onSubmit: (values: TaskPayload) => void | Promise<void>;
  onCancel?: () => void;
  busy?: boolean;
}) {
  const [form, setForm] = useState<TaskPayload>({
    taskNumber: initial?.taskNumber ?? 0,
    title: initial?.title ?? "",
    description: initial?.description ?? "",
    assignedTo: initial?.assignedTo ?? "",
    status: (initial?.status as TaskPayload["status"]) ?? "pending",
  });

  const submit = async () => {
    if (!form.title.trim() || !Number.isFinite(form.taskNumber) || form.taskNumber <= 0) return;
    await onSubmit({
      taskNumber: form.taskNumber,
      title: form.title.trim(),
      description: form.description?.trim() || undefined,
      assignedTo: form.assignedTo?.trim() || undefined,
      status: form.status,
    });
  };

  return (
    <div className="space-y-3">
      <Input
        label="N° de tarea"
        type="number"
        value={String(form.taskNumber)}
        onValueChange={(v) => setForm((f) => ({ ...f, taskNumber: Number(v) || 0 }))}
        isDisabled={mode === "edit"}
      />
      <Input
        label="Título"
        value={form.title}
        onValueChange={(v) => setForm((f) => ({ ...f, title: v }))}
        placeholder="Definir endpoints…"
      />
      <Textarea
        label="Descripción"
        value={form.description}
        onValueChange={(v) => setForm((f) => ({ ...f, description: v }))}
        placeholder="Detalles de la tarea…"
      />
      <Input
        label="Asignado a"
        value={form.assignedTo}
        onValueChange={(v) => setForm((f) => ({ ...f, assignedTo: v }))}
        placeholder="usuario.demo"
      />
      <Select
        label="Estado"
        selectedKeys={new Set([form.status])}
        onSelectionChange={(keys) => {
          const first = Array.from(keys)[0] as TaskPayload["status"] | undefined;
          if (first) setForm((f) => ({ ...f, status: first }));
        }}
      >
        {STATUS.map((s) => (
          <SelectItem key={s.key}>{s.label}</SelectItem>
        ))}
      </Select>

      <div className="flex gap-2 pt-1">
        {onCancel && (
          <Button variant="flat" onPress={onCancel} isDisabled={busy}>
            Cancelar
          </Button>
        )}
        <Button onPress={submit} isLoading={busy}>
          {mode === "edit" ? "Guardar cambios" : "Crear tarea"}
        </Button>
      </div>
    </div>
  );
}
