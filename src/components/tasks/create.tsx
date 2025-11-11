"use client";

import { useState } from "react";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/modal";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { useRouter } from "next/navigation";
import { createTask } from "@/api/tasks/create"; // IMPORTANTE función de API
import { usePermissions } from "@/utils/context/permissionsContext";

const statuses = [
  { key: "pending", label: "Pendiente" },
  { key: "in_progress", label: "En progreso" },
  { key: "completed", label: "Completada" },
];

export default function TaskCreate({ orgId, projectId }: { orgId: string; projectId: string }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    taskNumber: "",
    title: "",
    description: "",
    assignedTo: "",
    status: "pending",
  });
  const router = useRouter();
  const {can} = usePermissions();
  const canCreate = can('tasks', 'create');

  const onSubmit = async () => {
    const num = Number(form.taskNumber);
    if (!Number.isFinite(num) || num <= 0) return;

    setBusy(true);
    try {
      await createTask({
        orgCode: orgId,
        projectCode: projectId,
        taskNumber: num,
        title: form.title.trim(),
        description: form.description.trim() || undefined,
        assignedTo: form.assignedTo.trim() || undefined,
        status: form.status as any,
      });
      setOpen(false);
      setForm({ taskNumber: "", title: "", description: "", assignedTo: "", status: "pending" });
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Button size="sm" onPress={() => setOpen(true)} isDisabled={!canCreate}>Crear tarea</Button>

      <Modal isOpen={open} onOpenChange={setOpen}>
        <ModalContent>
          {() => (
            <>
              <ModalHeader>Crear tarea</ModalHeader>
              <ModalBody className="space-y-3">
                <Input
                  label="N° de tarea"
                  placeholder="42"
                  type="number"
                  value={form.taskNumber}
                  onValueChange={(v) => setForm((f) => ({ ...f, taskNumber: v }))}
                />
                <Input
                  label="Título"
                  placeholder="Definir endpoints"
                  value={form.title}
                  onValueChange={(v) => setForm((f) => ({ ...f, title: v }))}
                />
                <Textarea
                  label="Descripción"
                  placeholder="Detalles de la tarea…"
                  value={form.description}
                  onValueChange={(v) => setForm((f) => ({ ...f, description: v }))}
                />
                <Input
                  label="Asignado a"
                  placeholder="usuario.demo"
                  value={form.assignedTo}
                  onValueChange={(v) => setForm((f) => ({ ...f, assignedTo: v }))}
                />
                <Select
                  label="Estado"
                  selectedKeys={new Set([form.status])}
                  onSelectionChange={(keys) => {
                    const first = Array.from(keys)[0] as string | undefined;
                    if (first) setForm((f) => ({ ...f, status: first }));
                  }}
                >
                  {statuses.map(s => <SelectItem key={s.key}>{s.label}</SelectItem>)}
                </Select>
              </ModalBody>
              <ModalFooter>
                <Button variant="flat" onPress={() => setOpen(false)}>Cancelar</Button>
                <Button isLoading={busy} onPress={onSubmit}>Crear</Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
