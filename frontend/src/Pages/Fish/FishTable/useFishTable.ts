import { useQuery } from "@tanstack/react-query"
import { useLanguage } from "../../../hooks/useLanguage"
import { fetchFish } from "../../../api/fish/fetchFish"
import { useState } from "react"
import type { FishSchemaType } from "../../../api/fish/fishSchema"

export const useFishTable = () => {
  const [ page, setPage ] = useState(0);
  const [ rowsPerPage, setRowsPerPage ] = useState(10);
  const language  = useLanguage()
  
  const { data, isError, error } = useQuery<FishSchemaType[]>({
    queryKey: ['fish'],
    queryFn: async () => await fetchFish(language),
  })

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return {
    data,
    isError,
    error,
    page,
    rowsPerPage,
    handleChangePage,
    handleChangeRowsPerPage
  }
}