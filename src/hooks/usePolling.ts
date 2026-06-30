// Copyright (c), Mysten Labs, Inc.
// SPDX-License-Identifier: Apache-2.0

import { useEffect, useRef } from 'react';
import { POLLING_INTERVAL_MS } from '../shared/constants';

/**
 * Calls the given callback immediately and then at a fixed interval.
 * Cleans up the interval on unmount or when dependencies change.
 */
export function usePolling(callback: () => void, deps: React.DependencyList): void {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    callbackRef.current();

    const intervalId = setInterval(() => {
      callbackRef.current();
    }, POLLING_INTERVAL_MS);

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
