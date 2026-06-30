// Copyright (c), Mysten Labs, Inc.
// SPDX-License-Identifier: Apache-2.0

import { useSignAndExecuteTransaction, useSuiClient } from '@mysten/dapp-kit';

/**
 * Wraps useSignAndExecuteTransaction with the standard execute configuration
 * used throughout the app (showRawEffects + showEffects).
 */
export function useExecuteTransaction() {
  const suiClient = useSuiClient();

  return useSignAndExecuteTransaction({
    execute: async ({ bytes, signature }) =>
      await suiClient.executeTransactionBlock({
        transactionBlock: bytes,
        signature,
        options: {
          showRawEffects: true,
          showEffects: true,
        },
      }),
  });
}
