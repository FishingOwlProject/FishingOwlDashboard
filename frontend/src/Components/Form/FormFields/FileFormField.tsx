import { styled } from '@mui/material/styles'
import Button from '@mui/material/Button'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import { useFieldContext } from '../form-context'
import { Typography } from '@mui/material'

const VisuallyHiddenInput = styled('input')({
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
})

type FileFormatFieldProps = {
  text: string
  multiple: boolean
}

export default function SingleFileFormatField({
  text,
}: FileFormatFieldProps) {

  const field = useFieldContext<File | null>()
  const errors = field.state.meta.errors
  
  return (
    <div>
      <Button
        component="label"
        role={undefined}
        variant="contained"
        tabIndex={-1}
        startIcon={<CloudUploadIcon />}
        color={errors.length === 0 ? 'primary' : 'error'}
      >
        
        {text}
        
        <VisuallyHiddenInput
          type="file"
          onChange={(e) => {
            const files = e.target.files

            if(files && files.length > 0) {
              field.handleChange(files[0])
            }
            else {
              field.handleChange(null)
            }
          }}
          onBlur={field.handleBlur}
          multiple={false}
        />
      </Button>
      
      {errors.length > 0 && (
        <Typography
          sx = {{
            mt: 2
          }}
          variant="body1"
          color="error"
        >
          {errors[0]?.message}
        </Typography>
      )}
    </div>
  )
}