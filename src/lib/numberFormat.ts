/**
 * Polish locale (pl-PL) number formatting utilities
 * - Decimal separator: comma (,)
 * - Thousand separator: space ( )
 */

/**
 * Parse a Polish-formatted number string to a JavaScript number
 * @param value - Polish formatted string (e.g., "1 234,56")
 * @returns Parsed number or null if invalid
 */
export function parsePolishNumber(value: string): number | null {
  if (!value || value.trim() === '') {
    return null
  }

  // Remove all spaces (thousand separators)
  // Replace comma with dot for JavaScript parsing
  const normalized = value.trim().replace(/\s/g, '').replace(',', '.')

  const parsed = parseFloat(normalized)

  return isNaN(parsed) ? null : parsed
}

/**
 * Format a number to Polish locale format
 * @param value - Number to format
 * @param decimals - Number of decimal places
 * @returns Polish formatted string (e.g., "1 234,56")
 */
export function formatPolishNumber(value: number, decimals: number = 0): string {
  // Split into integer and decimal parts
  const fixed = value.toFixed(decimals)
  const parts = fixed.split('.')
  const integerPart = parts[0] || '0'
  const decimalPart = parts[1]

  // Add thousand separators (space)
  const withThousands = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

  // Combine with comma as decimal separator
  if (decimals > 0 && decimalPart) {
    return `${withThousands},${decimalPart}`
  }

  return withThousands
}

/**
 * Format a number for display in templates (handles null/undefined safely)
 * @param value - Number to format (can be null/undefined)
 * @param decimals - Number of decimal places
 * @returns Polish formatted string or empty string if value is null
 */
export function formatPolishDisplay(
  value: number | null | undefined,
  decimals: number = 0
): string {
  if (value === null || value === undefined) {
    return ''
  }

  return formatPolishNumber(value, decimals)
}

/**
 * Validate if a string is a valid Polish number input
 * Allows: digits, one comma, spaces
 * Rejects: dots, multiple commas, letters
 * @param value - String to validate
 * @returns true if valid Polish number format
 */
export function isValidPolishNumberInput(value: string): boolean {
  if (!value || value.trim() === '') {
    return true // Empty is valid (will be parsed as null)
  }

  // Check for invalid characters (dot, letters, special chars except comma and space)
  if (/[^\d,\s-]/.test(value)) {
    return false
  }

  // Check for multiple commas
  const commaCount = (value.match(/,/g) || []).length
  if (commaCount > 1) {
    return false
  }

  // Check for multiple minus signs or minus not at start
  const minusCount = (value.match(/-/g) || []).length
  if (minusCount > 1 || (minusCount === 1 && value.indexOf('-') !== 0)) {
    return false
  }

  return true
}
