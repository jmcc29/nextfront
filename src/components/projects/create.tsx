"use client";

import { useState } from "react";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/modal";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Textarea } from "@heroui/input";
import { useRouter } from "next/navigation";
import { createProject } from "@/api/projects/create";
import { usePermissions } from '@/utils/context/permissionsContext';

export default function ProjectCreate({ orgId }: { orgId: string }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ code: "", name: "", description: "" });
  const router = useRouter();
  
  const {can} = usePermissions();
  const canCreate = can('projects', 'create');

  const onSubmit = async () => {
    setBusy(true);
    try {
      await createProject({
        orgCode: orgId,
        code: form.code.trim(),
        name: form.name.trim(),
        description: form.description.trim(),
      });
      setOpen(false);
      setForm({ code: "", name: "", description: "" });
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Button size="sm" onPress={() => setOpen(true)} isDisabled={!canCreate}>Crear proyecto</Button>

      <Modal isOpen={open} onOpenChange={setOpen}>
        <ModalContent>
          {() => (
            <>
              <ModalHeader>Crear proyecto</ModalHeader>
              <ModalBody className="space-y-3">
                <Input
                  label="Código"
                  placeholder="erp"
                  value={form.code}
                  onValueChange={(v) => setForm((f) => ({ ...f, code: v }))}
                />
                <Input
                  label="Nombre"
                  placeholder="Proyecto ERP"
                  value={form.name}
                  onValueChange={(v) => setForm((f) => ({ ...f, name: v }))}
                />
                <Textarea
                  label="Descripción"
                  placeholder="Descripción breve…"
                  value={form.description}
                  onValueChange={(v) => setForm((f) => ({ ...f, description: v }))}
                />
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
