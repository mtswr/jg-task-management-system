export const resetFormToDefaults = <T extends Record<string, any>>(
  resetFn: (values: T) => void,
  defaultValues: T
): void => {
  resetFn(defaultValues);
};

export const handleFormError = (
  error: unknown,
  message: string,
  toastFn: (title: string, options: { description: string }) => void
): void => {
  console.error(message, error);
  toastFn(message, {
    description: error instanceof Error ? error.message : 'An error occurred',
  });
};
