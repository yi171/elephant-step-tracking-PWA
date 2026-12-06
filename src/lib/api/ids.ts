/** Alert ids look like `${type}-${elephantId}-${YYYY-MM-DD}`. */
export const isAlertId = (id: string): boolean =>
  id.length <= 64 && /^[a-z_]+-[A-Za-z0-9]+-\d{4}-\d{2}-\d{2}$/.test(id);
