export function isDashboardRoute(pathname: string): boolean {
  return pathname.startsWith('/dashboard');
}

export function canAccess(session: any | null, pathname: string): boolean {
  if (isDashboardRoute(pathname) && !session) {
    return false;
  }
  return true;
}
