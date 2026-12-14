// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import {
  getHighestRole,
  type IsbRole,
} from "@amzn/innovation-sandbox-shared/utils/auth-utils";

// Labels match the implementation guide's Administrator, Manager and User guides.
const ROLE_LABELS: Record<IsbRole, string> = {
  Admin: "Administrator",
  Manager: "Manager",
  User: "User",
};

/** Returns the display label of `role`. */
export const getRoleLabel = (role: IsbRole): string => ROLE_LABELS[role];

/**
 * Returns the display label of the highest role in `roles`, or `undefined`
 * when there is none. Access is nested, so the highest role a user holds
 * describes all of their access.
 */
export const getHighestRoleLabel = (
  roles: readonly IsbRole[],
): string | undefined => {
  const highest = getHighestRole(roles);
  return highest === undefined ? undefined : getRoleLabel(highest);
};
