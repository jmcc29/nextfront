"use client";

import { useState } from "react";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/modal";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Textarea } from "@heroui/input";
import { useRouter } from "next/navigation";
import { createOrg } from "@/api/orgs/create"; //IMPORTANTE función de API
import { Can } from "../common/can";

export default function OrgCreate() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ code: "", name: "", description: "" });
  const router = useRouter();

  const onSubmit = async () => {
    setBusy(true);
    try {
      await createOrg({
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
      <Can rsname="orgs" scope="create">
          <Button size="sm" onPress={() => setOpen(true)}>Crear organización</Button>

        <Modal isOpen={open} onOpenChange={setOpen}>
          <ModalContent>
            {() => (
              <>
                <ModalHeader>Crear organización</ModalHeader>
                <ModalBody className="space-y-3">
                  <Input
                    label="Código"
                    placeholder="alpha"
                    value={form.code}
                    onValueChange={(v) => setForm((f) => ({ ...f, code: v }))}
                  />
                  <Input
                    label="Nombre"
                    placeholder="Organización Alpha"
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
      </Can>
    </>
  );
}
