import { Card, CardContent, Typography, Stack, Link as MLink, Avatar, Box, Chip, Grid } from '@mui/material'
import { Email, Phone, Language, Business, Home, Person } from '@mui/icons-material'
import type { User } from '@/store/usersSlice'

export default function UserDetails({ user }: { user: User }) {
  const addr = user.address

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Card 
      className="glass-card hover-lift"
      sx={{ 
        maxWidth: 800,
        mx: 'auto',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Stack spacing={4}>
          {/* Header Section */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="center">
            <Avatar
              sx={{
                bgcolor: 'primary.main',
                width: 80,
                height: 80,
                fontSize: '2rem',
                fontWeight: 600,
              }}
            >
              {getInitials(user.name)}
            </Avatar>
            <Box sx={{ flexGrow: 1 }}>
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  mb: 1,
                }}
              >
                {user.name}
              </Typography>
              {user.company && (
                <Chip
                  icon={<Business />}
                  label={user.company}
                  variant="outlined"
                  sx={{ 
                    borderColor: 'primary.main',
                    color: 'primary.main',
                    '& .MuiChip-icon': {
                      color: 'primary.main',
                    },
                  }}
                />
              )}
            </Box>
          </Stack>

          {/* Contact Information */}
          <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, color: 'text.primary' }}>
              Contact Information
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Card 
                  variant="outlined" 
                  sx={{ 
                    p: 2, 
                    height: '100%',
                    border: '1px solid rgba(99, 102, 241, 0.2)',
                    '&:hover': {
                      borderColor: 'primary.main',
                      boxShadow: '0 4px 12px rgba(99, 102, 241, 0.15)',
                    },
                  }}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: 'primary.main',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Email />
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        Email
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {user.email}
                      </Typography>
                    </Box>
                  </Stack>
                </Card>
              </Grid>

              {user.phone && (
                <Grid item xs={12} sm={6}>
                  <Card 
                    variant="outlined" 
                    sx={{ 
                      p: 2, 
                      height: '100%',
                      border: '1px solid rgba(99, 102, 241, 0.2)',
                      '&:hover': {
                        borderColor: 'primary.main',
                        boxShadow: '0 4px 12px rgba(99, 102, 241, 0.15)',
                      },
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          p: 1.5,
                          borderRadius: 2,
                          bgcolor: 'primary.main',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Phone />
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                          Phone
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {user.phone}
                        </Typography>
                      </Box>
                    </Stack>
                  </Card>
                </Grid>
              )}

              {user.website && (
                <Grid item xs={12} sm={6}>
                  <Card 
                    variant="outlined" 
                    sx={{ 
                      p: 2, 
                      height: '100%',
                      border: '1px solid rgba(99, 102, 241, 0.2)',
                      '&:hover': {
                        borderColor: 'primary.main',
                        boxShadow: '0 4px 12px rgba(99, 102, 241, 0.15)',
                      },
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          p: 1.5,
                          borderRadius: 2,
                          bgcolor: 'primary.main',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Language />
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                          Website
                        </Typography>
                        <MLink 
                          href={`https://${user.website}`} 
                          target="_blank" 
                          rel="noreferrer"
                          sx={{ 
                            fontWeight: 500,
                            textDecoration: 'none',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {user.website}
                        </MLink>
                      </Box>
                    </Stack>
                  </Card>
                </Grid>
              )}

              {addr && (
                <Grid item xs={12} sm={6}>
                  <Card 
                    variant="outlined" 
                    sx={{ 
                      p: 2, 
                      height: '100%',
                      border: '1px solid rgba(99, 102, 241, 0.2)',
                      '&:hover': {
                        borderColor: 'primary.main',
                        boxShadow: '0 4px 12px rgba(99, 102, 241, 0.15)',
                      },
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Box
                        sx={{
                          p: 1.5,
                          borderRadius: 2,
                          bgcolor: 'primary.main',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mt: 0.5,
                        }}
                      >
                        <Home />
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                          Address
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {addr.street}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {addr.suite}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {addr.city}, {addr.zipcode}
                        </Typography>
                      </Box>
                    </Stack>
                  </Card>
                </Grid>
              )}
            </Grid>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}
