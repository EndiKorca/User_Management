import { useState, useEffect } from 'react'
import { 
  Box, 
  Button, 
  TextField, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Stack, 
  Typography,
  Avatar,
  Divider,
  Alert,
  Collapse,
} from '@mui/material'
import { PersonAdd, Person, Email, Business, Phone, Language, Error } from '@mui/icons-material'
import { useDispatch } from 'react-redux'
import { addUser } from '@/store/usersSlice'
import { validateUserForm, validateName, validateEmail, validateCompany, validatePhone, validateWebsite } from '@/utils/validation'

export default function UserForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dispatch = useDispatch()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [website, setWebsite] = useState('')
  
  // Validation states
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    company?: string;
    phone?: string;
    website?: string;
  }>({})
  const [touched, setTouched] = useState<{
    name: boolean;
    email: boolean;
    company: boolean;
    phone: boolean;
    website: boolean;
  }>({
    name: false,
    email: false,
    company: false,
    phone: false,
    website: false,
  })
  const [submitAttempted, setSubmitAttempted] = useState(false)

  // Real-time validation
  const validateField = (field: string, value: string) => {
    let validation
    switch (field) {
      case 'name':
        validation = validateName(value)
        break
      case 'email':
        validation = validateEmail(value)
        break
      case 'company':
        validation = validateCompany(value)
        break
      case 'phone':
        validation = validatePhone(value)
        break
      case 'website':
        validation = validateWebsite(value)
        break
      default:
        return
    }
    
    setErrors(prev => ({
      ...prev,
      [field]: validation.isValid ? undefined : validation.message
    }))
  }

  // Check if form is valid
  const formValidation = validateUserForm({
    name,
    email,
    company: company || undefined,
    phone: phone || undefined,
    website: website || undefined,
  })
  
  const canSubmit = formValidation.isValid

  useEffect(() => {
    if (!open) {
      setName('')
      setEmail('')
      setCompany('')
      setPhone('')
      setWebsite('')
      setErrors({})
      setTouched({
        name: false,
        email: false,
        company: false,
        phone: false,
        website: false,
      })
      setSubmitAttempted(false)
    }
  }, [open])

  const handleFieldChange = (field: string, value: string) => {
    // Update the field value
    switch (field) {
      case 'name':
        setName(value)
        break
      case 'email':
        setEmail(value)
        break
      case 'company':
        setCompany(value)
        break
      case 'phone':
        setPhone(value)
        break
      case 'website':
        setWebsite(value)
        break
    }
    
    // Validate if field has been touched or submit was attempted
    if (touched[field as keyof typeof touched] || submitAttempted) {
      validateField(field, value)
    }
  }

  const handleFieldBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }))
    validateField(field, (() => {
      switch (field) {
        case 'name': return name
        case 'email': return email
        case 'company': return company
        case 'phone': return phone
        case 'website': return website
        default: return ''
      }
    })())
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitAttempted(true)
    
    // Validate all fields
    const finalValidation = validateUserForm({
      name,
      email,
      company: company || undefined,
      phone: phone || undefined,
      website: website || undefined,
    })
    
    if (!finalValidation.isValid) {
      setErrors(finalValidation.errors)
      return
    }
    
    dispatch(
      addUser({
        name: name.trim(),
        email: email.trim(),
        company: company.trim() || undefined,
        phone: phone.trim() || undefined,
        website: website.trim() || undefined,
      })
    )
    onClose()
  }

  const getInitials = (name: string) => {
    if (!name.trim()) return '?'
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      fullWidth 
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
        },
      }}
    >
      <DialogTitle sx={{ pb: 2 }}>
        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar
            sx={{
              bgcolor: 'primary.main',
              width: 40,
              height: 40,
            }}
          >
            <PersonAdd />
          </Avatar>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Add New User
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Fill in the details below to create a new user
            </Typography>
          </Box>
        </Stack>
      </DialogTitle>
      
      <Divider />
      
      <Box component="form" onSubmit={onSubmit}>
        <DialogContent sx={{ pt: 3 }}>
          <Stack spacing={3}>
            {/* Preview Avatar */}
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
              <Avatar
                sx={{
                  bgcolor: 'primary.main',
                  width: 80,
                  height: 80,
                  fontSize: '2rem',
                  fontWeight: 600,
                }}
              >
                {getInitials(name)}
              </Avatar>
            </Box>

            {/* Validation Error Alert */}
            <Collapse in={submitAttempted && !canSubmit}>
              <Alert 
                severity="error" 
                icon={<Error />}
                sx={{ mb: 2 }}
              >
                Please fix the errors below before submitting.
              </Alert>
            </Collapse>

            <TextField
              label="Full Name"
              value={name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              onBlur={() => handleFieldBlur('name')}
              required
              error={!!errors.name}
              helperText={errors.name || 'Enter the user\'s full name'}
              InputProps={{
                startAdornment: <Person sx={{ mr: 1, color: errors.name ? 'error.main' : 'text.secondary' }} />,
              }}
              fullWidth
            />
            
            <TextField
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              onBlur={() => handleFieldBlur('email')}
              required
              error={!!errors.email}
              helperText={errors.email || 'Enter a valid email address'}
              InputProps={{
                startAdornment: <Email sx={{ mr: 1, color: errors.email ? 'error.main' : 'text.secondary' }} />,
              }}
              fullWidth
            />
            
            <TextField 
              label="Company" 
              value={company} 
              onChange={(e) => handleFieldChange('company', e.target.value)}
              onBlur={() => handleFieldBlur('company')}
              error={!!errors.company}
              helperText={errors.company || 'Company name (optional)'}
              InputProps={{
                startAdornment: <Business sx={{ mr: 1, color: errors.company ? 'error.main' : 'text.secondary' }} />,
              }}
              fullWidth
            />
            
            <TextField 
              label="Phone Number" 
              value={phone} 
              onChange={(e) => handleFieldChange('phone', e.target.value)}
              onBlur={() => handleFieldBlur('phone')}
              error={!!errors.phone}
              helperText={errors.phone || 'Phone number (optional)'}
              placeholder="+1 (555) 123-4567"
              InputProps={{
                startAdornment: <Phone sx={{ mr: 1, color: errors.phone ? 'error.main' : 'text.secondary' }} />,
              }}
              fullWidth
            />
            
            <TextField 
              label="Website" 
              value={website} 
              onChange={(e) => handleFieldChange('website', e.target.value)}
              onBlur={() => handleFieldBlur('website')}
              error={!!errors.website}
              helperText={errors.website || 'Website domain (optional)'}
              placeholder="example.com"
              InputProps={{
                startAdornment: <Language sx={{ mr: 1, color: errors.website ? 'error.main' : 'text.secondary' }} />,
              }}
              fullWidth
            />
          </Stack>
        </DialogContent>
        
        <Divider />
        
        <DialogActions sx={{ p: 3, gap: 2 }}>
          <Button 
            onClick={onClose}
            variant="outlined"
            sx={{ minWidth: 100 }}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            variant="contained" 
            disabled={!canSubmit}
            sx={{
              minWidth: 100,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              boxShadow: '0 4px 14px 0 rgba(102, 126, 234, 0.4)',
              '&:hover': {
                background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
                boxShadow: '0 6px 20px 0 rgba(102, 126, 234, 0.5)',
              },
              '&:disabled': {
                background: 'rgba(0, 0, 0, 0.12)',
                boxShadow: 'none',
              },
            }}
          >
            Add User
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  )
}
