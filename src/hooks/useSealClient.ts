// Copyright (c), Mysten Labs, Inc.
// SPDX-License-Identifier: Apache-2.0

import { useMemo } from 'react';
import { useSuiClient } from '@mysten/dapp-kit';
import { getAllowlistedKeyServers, SealClient } from '@mysten/seal';

/**
 * Creates and memoizes a SealClient instance configured for the testnet.
 */
export function useSealClient(): SealClient {
  const suiClient = useSuiClient();

  return useMemo(
    () =>
      new SealClient({
        suiClient,
        serverObjectIds: getAllowlistedKeyServers('testnet'),
        verifyKeyServers: false,
      }),
    [suiClient],
  );
}
