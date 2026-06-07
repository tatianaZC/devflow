import { Avatar } from './Avatar'
import { Button } from './Button'
import { useCurrentUser } from '@/features/auth'
import { useLogout } from '@/features/auth'

export function TopBar() {
  const { data: user } = useCurrentUser()
  const logout = useLogout()

  return (
    <header className="h-14 border-b border-gray-200 bg-white flex items-center px-6 shrink-0 justify-between">
      <span className="text-sm text-gray-500">DevFlow</span>

      <div className="flex items-center gap-3">
        {user && (
          <>
            <Avatar name={user.name} size="sm" />
            <span className="text-sm text-gray-700">{user.name}</span>
          </>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => logout.mutate()}
          disabled={logout.isPending}
        >
          {logout.isPending ? 'Signing out...' : 'Sign out'}
        </Button>
      </div>
    </header>
  )
}
