const VALID_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 5 * 1024 * 1024;

export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: 'noImage' };
  }

  if (!VALID_TYPES.includes(file.type)) {
    return { valid: false, error: 'invalidFile' };
  }

  if (file.size > MAX_SIZE) {
    return { valid: false, error: 'fileTooLarge' };
  }

  return { valid: true, error: null };
}

export function simulateAnalysis(delay = 2500) {
  return new Promise((resolve) => {
    setTimeout(resolve, delay);
  });
}
