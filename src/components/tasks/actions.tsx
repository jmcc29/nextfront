"use client";

import { useState } from "react";
import { Button } from "@heroui/button";
import { Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/modal";
import { useRouter } from "next/navigation";
import ConfirmDialog from "@/components/common/confirm";
import TaskForm, { TaskPayload } from "./form";

// ajusta a tus helpers reales
import { updateTask } from "@/api/tasks/update";
import { deleteTask } from "@/api/tasks/remove";
import { usePermissions } from "@/utils/context/permissionsContext";

export default function TaskActions({
  orgId,
  projectId,
  taskId, // número como string del params
  initial,
}: {
  orgId: string;
  projectId: string;
  taskId: string;
  initial: {
    taskNumber: number;
    title: string;
    description?: string;
    assignedTo?: string;
    status: "pending" | "in_progress" | "completed";
  };
}) {
  const router = useRouter();
  const {can} = usePermissions();
  const canEdit = can('tasks', 'update');
  const canDelete = can('tasks', 'delete');
  // Edit
  const [openEdit, setOpenEdit] = useState(false);
  const [busyEdit, setBusyEdit] = useState(false);

  // Delete
  const [openDel, setOpenDel] = useState(false);
  const [busyDel, setBusyDel] = useState(false);

  const onEdit = async (values: TaskPayload) => {
    setBusyEdit(true);
    try {
      await updateTask("task:"+orgId+":"+projectId+":"+Number(taskId), {
        title: values.title,
        description: values.description,
        assignedTo: values.assignedTo,
        status: values.status,
      });
      setOpenEdit(false);
      router.refresh();
    } finally {
      setBusyEdit(false);
    }
  };

  const onDelete = async () => {
    setBusyDel(true);
    try {
      await deleteTask("task:"+orgId+":"+projectId+":"+Number(taskId));
      setOpenDel(false);
      router.push(`/orgs/${orgId}/projects/${projectId}/tasks`);
    } finally {
      setBusyDel(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Button size="sm" variant="flat" onPress={() => setOpenEdit(true)} isDisabled={!canEdit} >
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
              <ModalHeader>Editar tarea</ModalHeader>
              <ModalBody>
                <TaskForm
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
        title="Eliminar tarea"
        message={`¿Eliminar "#${initial.taskNumber} ${initial.title}"? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        confirmColor="danger"
      />
    </div>
  );
}
