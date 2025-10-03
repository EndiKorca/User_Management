import type { User } from '@/store/usersSlice'

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  if (!res.ok) throw new Error('Failed to fetch users')
  const data = (await res.json()) as any[]
  return data.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    phone: u.phone ?? '',
    website: u.website ?? '',
    company: u.company?.name ?? '',
    address: {
      street: u.address?.street ?? '',
      suite: u.address?.suite ?? '',
      city: u.address?.city ?? '',
      zipcode: u.address?.zipcode ?? '',
    },
  }))
}
