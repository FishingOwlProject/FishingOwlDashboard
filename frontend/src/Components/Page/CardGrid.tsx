import { Children, isValidElement, type ReactNode } from 'react'
import Grid, { type GridProps } from '@mui/material/Grid'

type CardGridProps = {
  /** Any cards or elements; each one gets its own grid cell. Give them a `key`. */
  children: ReactNode
  /** Width of one cell, out of 12 columns. */
  itemSize?: GridProps['size']
}

export default function CardGrid({
  children,
  itemSize = { xs: 12, md: 6, xl: 4 },
}: CardGridProps) {
  return (
    <Grid container spacing={3} columns={12} sx={{ alignItems: 'stretch' }}>
      {Children.toArray(children).map((child, index) => (
        <Grid key={isValidElement(child) ? child.key : index} size={itemSize}>
          {child}
        </Grid>
      ))}
    </Grid>
  )
}
