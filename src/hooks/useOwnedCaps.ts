// Copyright (c), Mysten Labs, Inc.
// SPDX-License-Identifier: Apache-2.0

import { useCallback } from 'react';
import { useCurrentAccount, useSuiClient } from '@mysten/dapp-kit';
import { useNetworkVariable } from '../networkConfig';
import { extractObjectFields } from '../shared/suiUtils';

interface CapObject {
  id: string;
  [key: string]: string;
}

/**
 * Returns a function that fetches owned Cap objects for a given module and
 * extracts a reference ID field (e.g. allowlist_id or service_id).
 */
export function useOwnedCaps(moduleName: string, referenceField: string) {
  const suiClient = useSuiClient();
  const currentAccount = useCurrentAccount();
  const packageId = useNetworkVariable('packageId');

  const fetchCaps = useCallback(async (): Promise<CapObject[]> => {
    if (!currentAccount?.address) return [];

    const res = await suiClient.getOwnedObjects({
      owner: currentAccount.address,
      options: {
        showContent: true,
        showType: true,
      },
      filter: {
        StructType: `${packageId}::${moduleName}::Cap`,
      },
    });

    return res.data
      .map((obj) => {
        const fields = extractObjectFields(obj!.data!);
        return {
          id: fields?.id.id,
          [referenceField]: fields?.[referenceField],
        };
      })
      .filter((item) => item.id != null) as CapObject[];
  }, [currentAccount?.address, suiClient, packageId, moduleName, referenceField]);

  return { fetchCaps, currentAccount };
}
