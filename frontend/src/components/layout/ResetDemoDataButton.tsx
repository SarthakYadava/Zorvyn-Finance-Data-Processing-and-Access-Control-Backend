'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useResetDemoData } from '@/hooks/useRecords';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

export function ResetDemoDataButton() {
  const router = useRouter();
  const { logout } = useAuth();
  const { mutateAsync, isPending } = useResetDemoData();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');

  async function handleReset() {
    setError('');

    try {
      await mutateAsync();
      logout();
      setOpen(false);
      router.push('/login');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Reset failed. Please try again.';
      setError(message);
    }
  }

  return (
    <>
      <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Reset Demo Data
      </Button>

      <Modal
        open={open}
        onClose={() => {
          if (!isPending) {
            setOpen(false);
            setError('');
          }
        }}
        title="Reset Demo Data"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-sm leading-6 text-slate-400">
            This will delete all newly added users and records, then restore the
            original seeded dataset.
          </p>
          <p className="text-sm leading-6 text-slate-400">
            You will be signed out immediately after the reset because the seeded
            admin account is recreated from scratch.
          </p>

          {error && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setOpen(false);
                setError('');
              }}
              className="flex-1 justify-center"
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="danger"
              onClick={handleReset}
              loading={isPending}
              className="flex-1 justify-center"
            >
              Reset Now
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
