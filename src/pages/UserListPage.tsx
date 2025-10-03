import { useEffect, useState } from 'react'
import { Typography, Stack, Button, Paper, Box } from '@mui/material'
import { Add, People } from '@mui/icons-material'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from '@/api/jsonplaceholder'
import { RootState } from '@/store'
import { setUsers } from '@/store/usersSlice'
import UserForm from '@/components/UserForm/UserForm'
import UserList from '@/components/UserList/UserList'

export default function UserListPage() {
  const dispatch = useDispatch()
  const loaded = useSelector((s: RootState) => s.users.loaded)
  const [openAdd, setOpenAdd] = useState(false)

  useEffect(() => {
    if (!loaded) {
      fetchUsers()
        .then((data) => dispatch(setUsers(data)))
        .catch(() => {})
    }
  }, [dispatch, loaded])

  return (
    <Box>
      {/* Header Section */}
      <Paper 
        elevation={0} 
        className="glass-card"
        sx={{ 
          p: 4, 
          mb: 4, 
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Stack 
          direction={{ xs: 'column', sm: 'row' }} 
          alignItems={{ xs: 'stretch', sm: 'center' }} 
          justifyContent="space-between" 
          spacing={3}
        >
          <Box>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1 }}>
              <People sx={{ color: 'primary.main', fontSize: 32 }} />
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Users
              </Typography>
            </Stack>
            <Typography variant="body1" color="text.secondary">
              Manage your user database with ease
            </Typography>
          </Box>
          <Button 
            variant="contained" 
            size="large"
            startIcon={<Add />}
            onClick={() => setOpenAdd(true)}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              boxShadow: '0 4px 14px 0 rgba(102, 126, 234, 0.4)',
              '&:hover': {
                background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
                boxShadow: '0 6px 20px 0 rgba(102, 126, 234, 0.5)',
              },
            }}
          >
            Add New User
          </Button>
        </Stack>
      </Paper>

      {/* User List */}
      <UserList />
      <UserForm open={openAdd} onClose={() => setOpenAdd(false)} />
    </Box>
  )
}
