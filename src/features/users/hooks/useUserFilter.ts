import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDataTable } from "../../../shared/hooks/useDataTable";
import { type UserFilter, userFilterSchema } from "../schemas/userFilterSchema";
import { useUserFilterParams } from "./useUserFilterParams";

/**
 * Hook que se encarga de manejar el estado del formulario para filtrar usuarios
 */

interface Props {
  open: boolean;
  onClose: () => void;
}

export const useUserFilter = ({ open, onClose }: Props) => {
  const { resetPageIndex } = useDataTable();
  const { filters, setFilters } = useUserFilterParams();

  const form = useForm({
    resolver: zodResolver(userFilterSchema),
    defaultValues: filters,
  });

  useEffect(() => {
    if (open) {
      form.reset(filters);
    }
  }, [open, filters, form]);

  const onSubmit = form.handleSubmit((data: UserFilter) => {
    setFilters({ roleIds: data.roleIds, enabled: data.enabled });
    resetPageIndex();
    onClose();
  });

  const cleanFilters = () => {
    const cleanValues = {
      roleIds: [],
      enabled: null,
    };
    form.reset(cleanValues);
    setFilters(cleanValues);
    resetPageIndex();
  };

  return {
    form,
    onSubmit,
    filters,
    setFilters,
    cleanFilters,
  };
};
