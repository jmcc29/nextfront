import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card";
import Link from "next/link";
import { ReactNode } from "react";

export default function ResourceCard({
  title,
  description,
  href,
  icon,
  ctaLabel = "Ir",
  disabled = false,
}: {
  title: string;
  description?: string;
  href?: string;       // opcional: puedes dejarla sin link (p. ej. Proyectos/Tareas en inicio)
  icon?: ReactNode;
  ctaLabel?: string;
  disabled?: boolean;  // para comunicar que depende de otro recurso
}) {
  const content = (
    <Card className="h-full">
      <CardHeader className="flex gap-2 items-center">
        {icon}
        <h3 className="font-medium">{title}</h3>
      </CardHeader>
      <CardBody className="pt-0 text-sm text-neutral-600">
        {description}
      </CardBody>
      {href && !disabled && (
        <CardFooter>
          <span className="text-green-700 font-medium">{ctaLabel} →</span>
        </CardFooter>
      )}
      {disabled && (
        <CardFooter>
          <span className="text-neutral-400 text-sm">Disponible desde su recurso padre</span>
        </CardFooter>
      )}
    </Card>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className="block">
        {content}
      </Link>
    );
  }
  return content;
}
