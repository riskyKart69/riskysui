// Copyright (c), Mysten Labs, Inc.
// SPDX-License-Identifier: Apache-2.0

/**
 * Extracts the `fields` object from a Sui object's content.
 * Handles the common pattern of casting the content to access nested fields.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function extractObjectFields(data: { content?: unknown }): Record<string, any> | undefined {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data?.content as { fields: any })?.fields;
}
