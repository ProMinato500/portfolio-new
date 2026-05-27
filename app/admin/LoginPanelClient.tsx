'use client';

import React from 'react';
import LoginPanel from '@/components/admin/LoginPanel';

export default function LoginPanelClient() {
  return (
    <LoginPanel onLoginSuccess={() => window.location.reload()} />
  );
}
