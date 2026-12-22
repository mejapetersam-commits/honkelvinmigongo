import { createFileRoute, redirect } from '@tanstack/react-router';
export const Route = createFileRoute('/accountability')({ beforeLoad: () => { throw redirect({ to: '/vision', hash: 'accountability' }); } });
