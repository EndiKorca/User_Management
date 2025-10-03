import { Typography, Box } from '@mui/material'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store'
import { selectUserById, setUsers } from '@/store/usersSlice'
import UserDetails from '@/components/UserDetails/UserDetails'
import { useEffect } from 'react'
import { fetchUsers } from '@/api/jsonplaceholder'

export default function UserDetailsPage() {
  const dispatch = useDispatch()
  const params = useParams()
  const id = Number(params.id)
  const user = useSelector((s: RootState) => selectUserById(id)(s))
  const loaded = useSelector((s: RootState) => s.users.loaded)

  useEffect(() => {
    if (!loaded) {
      fetchUsers()
        .then((data) => dispatch(setUsers(data)))
        .catch(() => {})
    }
  }, [dispatch, loaded])

  return (
    <Box>
      {!user ? (
        <Typography variant="h6" color="error">
          User not found
        </Typography>
      ) : (
        <UserDetails user={user} />
      )}
    </Box>
  )
}
