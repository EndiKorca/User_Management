import { useMemo, useState } from 'react'
import {
  Box,
  IconButton,
  Paper,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Stack,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Card,
  CardContent,
  Typography,
  Avatar,
  Grid,
  Alert,
  Snackbar,
} from '@mui/material'
import { Edit, Delete, Search, Person, Email, Business, Phone, Language, Check, Close } from '@mui/icons-material'
import { Link as RouterLink } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store'
import {
  deleteUser,
  selectUsersFilteredSorted,
  setSearch,
  setSort,
  SortKey,
  SortOrder,
  updateUser,
} from '@/store/usersSlice'
import { validateName, validateEmail } from '@/utils/validation'

export default function UserList() {
  const dispatch = useDispatch()
  const users = useSelector(selectUsersFilteredSorted)
  const sortKey = useSelector((s: RootState) => s.users.sortKey)
  const sortOrder = useSelector((s: RootState) => s.users.sortOrder)
  const search = useSelector((s: RootState) => s.users.search)
  const [editId, setEditId] = useState<number | null>(null)
  const [editName, setEditName] = useState('')
  const [editEmail, setEditEmail] = useState('')
  const [editErrors, setEditErrors] = useState<{
    name?: string;
    email?: string;
  }>({})
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({
    open: false,
    message: '',
    severity: 'success',
  })

  const onEdit = (id: number, name: string, email: string) => {
    setEditId(id)
    setEditName(name)
    setEditEmail(email)
    setEditErrors({})
  }

  const validateEditFields = () => {
    const nameValidation = validateName(editName)
    const emailValidation = validateEmail(editEmail)
    
    const errors: { name?: string; email?: string } = {}
    
    if (!nameValidation.isValid) {
      errors.name = nameValidation.message
    }
    
    if (!emailValidation.isValid) {
      errors.email = emailValidation.message
    }
    
    setEditErrors(errors)
    return Object.keys(errors).length === 0
  }

  const onSave = () => {
    if (editId === null) return
    
    if (!validateEditFields()) {
      setSnackbar({
        open: true,
        message: 'Please fix the validation errors before saving',
        severity: 'error',
      })
      return
    }
    
    try {
      dispatch(updateUser({ id: editId, changes: { name: editName.trim(), email: editEmail.trim() } }))
      setEditId(null)
      setEditErrors({})
      setSnackbar({
        open: true,
        message: 'User updated successfully!',
        severity: 'success',
      })
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Failed to update user. Please try again.',
        severity: 'error',
      })
    }
  }

  const onCancel = () => {
    setEditId(null)
    setEditErrors({})
  }

  const onDelete = (id: number) => {
    try {
      dispatch(deleteUser(id))
      setSnackbar({
        open: true,
        message: 'User deleted successfully!',
        severity: 'success',
      })
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Failed to delete user. Please try again.',
        severity: 'error',
      })
    }
  }

  const handleSnackbarClose = () => {
    setSnackbar(prev => ({ ...prev, open: false }))
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const toolbar = useMemo(
    () => (
      <Paper 
        elevation={0} 
        className="glass-card"
        sx={{ 
          p: 3, 
          mb: 3,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          alignItems={{ xs: 'stretch', sm: 'center' }}
        >
          <TextField
            placeholder="Search users..."
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            sx={{ flexGrow: 1 }}
          />
          <FormControl sx={{ minWidth: 120 }}>
            <InputLabel>Sort by</InputLabel>
            <Select
              value={sortKey}
              label="Sort by"
              onChange={(e) => dispatch(setSort({ key: e.target.value as SortKey, order: sortOrder }))}
            >
              <MenuItem value="none">None</MenuItem>
              <MenuItem value="name">Name</MenuItem>
              <MenuItem value="email">Email</MenuItem>
              <MenuItem value="company">Company</MenuItem>
            </Select>
          </FormControl>
          <Button
            variant="outlined"
            onClick={() => dispatch(setSort({ key: sortKey, order: sortOrder === 'asc' ? 'desc' : 'asc' }))}
            sx={{ minWidth: 60 }}
          >
            {sortOrder === 'asc' ? '↑' : '↓'}
          </Button>
        </Stack>
      </Paper>
    ),
    [dispatch, search, sortKey, sortOrder]
  )

  return (
    <Box>
      {toolbar}
      <Grid container spacing={3}>
        {users.map((user, index) => (
          <Grid item xs={12} sm={6} md={4} key={user.id}>
            <Card 
              className="hover-lift"
              sx={{ 
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease-in-out',
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Stack spacing={2}>
                  {/* Header with Avatar and Actions */}
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Avatar
                      sx={{
                        bgcolor: 'primary.main',
                        width: 48,
                        height: 48,
                        fontSize: '1.2rem',
                        fontWeight: 600,
                      }}
                    >
                      {getInitials(user.name)}
                    </Avatar>
                    <Stack direction="row" spacing={0.5}>
                      {editId === user.id ? (
                        <>
                          <IconButton 
                            size="small" 
                            onClick={onSave}
                            sx={{ 
                              color: 'success.main',
                              '&:hover': { bgcolor: 'success.light', color: 'white' }
                            }}
                            title="Save changes"
                          >
                            <Check />
                          </IconButton>
                          <IconButton 
                            size="small" 
                            onClick={onCancel}
                            sx={{ 
                              color: 'error.main',
                              '&:hover': { bgcolor: 'error.light', color: 'white' }
                            }}
                            title="Cancel editing"
                          >
                            <Close />
                          </IconButton>
                        </>
                      ) : (
                        <>
                          <IconButton 
                            size="small" 
                            onClick={() => onEdit(user.id, user.name, user.email)}
                            sx={{ 
                              color: 'primary.main',
                              '&:hover': { bgcolor: 'primary.light', color: 'white' }
                            }}
                            title="Edit user"
                          >
                            <Edit />
                          </IconButton>
                          <IconButton 
                            size="small" 
                            onClick={() => onDelete(user.id)} 
                            sx={{ 
                              color: 'error.main',
                              '&:hover': { bgcolor: 'error.light', color: 'white' }
                            }}
                            title="Delete user"
                          >
                            <Delete />
                          </IconButton>
                        </>
                      )}
                    </Stack>
                  </Stack>

                  {/* User Info */}
                  <Box>
                    {editId === user.id ? (
                      <Stack spacing={2}>
                        <TextField
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          onBlur={() => {
                            const validation = validateName(editName)
                            setEditErrors(prev => ({
                              ...prev,
                              name: validation.isValid ? undefined : validation.message
                            }))
                          }}
                          size="small"
                          fullWidth
                          label="Name"
                          required
                          error={!!editErrors.name}
                          helperText={editErrors.name || 'Enter the user\'s full name'}
                          InputProps={{
                            startAdornment: <Person sx={{ mr: 1, fontSize: 16, color: editErrors.name ? 'error.main' : 'text.secondary' }} />,
                          }}
                        />
                        <TextField
                          value={editEmail}
                          onChange={(e) => setEditEmail(e.target.value)}
                          onBlur={() => {
                            const validation = validateEmail(editEmail)
                            setEditErrors(prev => ({
                              ...prev,
                              email: validation.isValid ? undefined : validation.message
                            }))
                          }}
                          size="small"
                          fullWidth
                          label="Email"
                          type="email"
                          required
                          error={!!editErrors.email}
                          helperText={editErrors.email || 'Enter a valid email address'}
                          InputProps={{
                            startAdornment: <Email sx={{ mr: 1, fontSize: 16, color: editErrors.email ? 'error.main' : 'text.secondary' }} />,
                          }}
                        />
                        {(editErrors.name || editErrors.email) && (
                          <Alert severity="error" sx={{ mt: 1 }}>
                            Please fix the validation errors above before saving.
                          </Alert>
                        )}
                      </Stack>
                    ) : (
                      <Stack spacing={1.5}>
                        <Typography 
                          variant="h6" 
                          component={RouterLink}
                          to={`/users/${user.id}`}
                          sx={{ 
                            textDecoration: 'none',
                            color: 'text.primary',
                            fontWeight: 600,
                            '&:hover': {
                              color: 'primary.main',
                            },
                          }}
                        >
                          {user.name}
                        </Typography>
                        
                        <Stack spacing={1}>
                          <Stack direction="row" alignItems="center" spacing={1}>
                            <Email sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="body2" color="text.secondary">
                              {user.email}
                            </Typography>
                          </Stack>
                          
                          {user.company && (
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Business sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="body2" color="text.secondary">
                                {user.company}
                              </Typography>
                            </Stack>
                          )}
                          
                          {user.phone && (
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Phone sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="body2" color="text.secondary">
                                {user.phone}
                              </Typography>
                            </Stack>
                          )}
                          
                          {user.website && (
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Language sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="body2" color="text.secondary">
                                {user.website}
                              </Typography>
                            </Stack>
                          )}
                        </Stack>
                      </Stack>
                    )}
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      
      {users.length === 0 && (
        <Paper 
          elevation={0} 
          className="glass-card"
          sx={{ 
            p: 6, 
            textAlign: 'center',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Person sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No users found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try adjusting your search or filter criteria
          </Typography>
        </Paper>
      )}
      
      {/* Success/Error Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleSnackbarClose} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}