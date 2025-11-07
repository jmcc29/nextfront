"use client";

import { useState } from "react";
import { Button } from "@heroui/button";
import { Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/modal";
import OrgForm, { OrgPayload } from "./form";
import ConfirmDialog from "@/components/common/confirm";
import { useRouter } from "next/navigation";

// Ajusta estos imports a tus helpers reales:
import { updateOrg } from "@/api/orgs/update";
import { deleteOrg } from "@/api/orgs/remove";
import { usePermissions } from "@/utils/context/permissionsContext";
import { Can } from "../common/can";

export default function OrgActions({
  orgId,          // orgId = code (alpha, beta, etc.)
  initial,        // { code, name, description }
}: {
  orgId: string;
  initial: { code: string; name: string; description?: string };
}) {
  const router = useRouter();
  const {can} = usePermissions();
  // Edit
  const [openEdit, setOpenEdit] = useState(false);
  const [busyEdit, setBusyEdit] = useState(false);

  // Delete
  const [openDel, setOpenDel] = useState(false);
  const [busyDel, setBusyDel] = useState(false);

  const onEdit = async (values: OrgPayload) => {
    setBusyEdit(true);
    try {
      await updateOrg("org:"+orgId, { name: values.name, description: values.description });
      setOpenEdit(false);
      router.refresh();
    } finally {
      setBusyEdit(false);
    }
  };

  const onDelete = async () => {
    setBusyDel(true);
    try {
      await deleteOrg("org:"+orgId);
      setOpenDel(false);
      router.push("/orgs");
    } finally {
      setBusyDel(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Can rsname="orgs" scope="update">
        <Button size="sm" variant="flat" onPress={() => setOpenEdit(true)}>
          Editar
        </Button>  
      </Can>
      
      <Can rsname="orgs" scope="delete">
        <Button size="sm" color="danger" variant="flat" onPress={() => setOpenDel(true)}>
          Eliminar
        </Button>
      </Can>
      {/* Modal Editar */}
      <Modal isOpen={openEdit} onOpenChange={setOpenEdit}>
        <ModalContent>
          {() => (
            <>
              <ModalHeader>Editar organización</ModalHeader>
              <ModalBody>
                <OrgForm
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
        title="Eliminar organización"
        message={`¿Eliminar "${initial.name}"? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        confirmColor="danger"
      />
    </div>
  );
}
