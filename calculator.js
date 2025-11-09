/**
 * Simple Calculator Class
 * Provides basic arithmetic operations
 */
class Calculator {
  /**
   * Add two numbers
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Sum of a and b
   */
  add(a, b) {
    return Number(a) + Number(b);
  }

  /**
   * Subtract two numbers
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Difference of a and b
   */
  subtract(a, b) {
    return Number(a) - Number(b);
  }

  /**
   * Multiply two numbers
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Product of a and b
   */
  multiply(a, b) {
    return Number(a) * Number(b);
  }

  /**
   * Divide two numbers
   * @param {number} a - First number (dividend)
   * @param {number} b - Second number (divisor)
   * @returns {number|string} Quotient or error message
   */
  divide(a, b) {
    if (Number(b) === 0) {
      return 'Error: Division by zero';
    }
    return Number(a) / Number(b);
  }
}

// Export for Node.js (testing)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Calculator;
}
