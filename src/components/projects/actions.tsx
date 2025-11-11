"use client";

import { useState } from "react";
import { Button } from "@heroui/button";
import { Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/modal";
import { useRouter } from "next/navigation";
import ConfirmDialog from "@/components/common/confirm";
import ProjectForm, { ProjectPayload } from "./form";

// Ajusta a tus helpers reales
import { updateProject } from "@/api/projects/update";
import { deleteProject } from "@/api/projects/remove";
import { usePermissions } from "@/utils/context/permissionsContext";

export default function ProjectActions({
  orgId,
  projectId, // code del proyecto
  initial,    // { code, name, description }
}: {
  orgId: string;
  projectId: string;
  initial: { code: string; name: string; description?: string };
}) {
  const router = useRouter();
  const {can} = usePermissions();
  const canUpdate = can('projects', 'update');
  const canDelete = can('projects', 'delete');
  // Edit
  const [openEdit, setOpenEdit] = useState(false);
  const [busyEdit, setBusyEdit] = useState(false);

  // Delete
  const [openDel, setOpenDel] = useState(false);
  const [busyDel, setBusyDel] = useState(false);

  const onEdit = async (values: ProjectPayload) => {
    setBusyEdit(true);
    try {
      await updateProject("project:"+orgId+":"+projectId, { name: values.name, description: values.description });
      setOpenEdit(false);
      router.refresh();
    } finally {
      setBusyEdit(false);
    }
  };

  const onDelete = async () => {
    setBusyDel(true);
    try {
      await deleteProject("project:"+orgId+":"+projectId);
      setOpenDel(false);
      router.push(`/orgs/${orgId}/projects`);
    } finally {
      setBusyDel(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Button size="sm" variant="flat" onPress={() => setOpenEdit(true)} isDisabled={!canUpdate}>
        Editar
      </Button>
      <Button size="sm" color="danger" variant="flat" onPress={() => setOpenDel(true)} isDisabled={!canDelete}>
        Eliminar
      </Button>

      {/* Modal Editar */}
      <Modal isOpen={openEdit} onOpenChange={setOpenEdit}>
        <ModalContent>
          {() => (
            <>
              <ModalHeader>Editar proyecto</ModalHeader>
              <ModalBody>
                <ProjectForm
                  initial={initial}
                  mode="edit"
                  busy={busyEdit}
                  onSubmit={onEdit}
                  onCancel={() => setOpenEdit(false)}
                />
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Confirmar eliminación */}
      <ConfirmDialog
        open={openDel}
        onClose={() => setOpenDel(false)}
        onConfirm={onDelete}
        busy={busyDel}
        title="Eliminar proyecto"
        message={`¿Eliminar "${initial.name}"? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        confirmColor="danger"
      />
    </div>
  );
}
