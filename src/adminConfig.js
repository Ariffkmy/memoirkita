const ADMIN_EMAILS = ['nakrayadigitalcard@gmail.com']

export function isAdmin(session) {
  const email = session?.user?.email?.toLowerCase()
  return !!email && ADMIN_EMAILS.includes(email)
}
