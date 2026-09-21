import type { Fish } from "../../../api/fish/fishSchema"

const paginationModel = { page: 0, pageSize: 5 }

const getRowId = (row: Fish) => {
  return row.name
}

export const useFishTableConfig = () => {
  return {
    paginationModel,
    getRowId
  }
}