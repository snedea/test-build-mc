const Calculator = require('../calculator.js');

describe('Calculator', () => {
  let calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('Addition', () => {
    test('should add two positive numbers', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test('should add zero', () => {
      expect(calculator.add(0, 0)).toBe(0);
    });

    test('should add negative numbers', () => {
      expect(calculator.add(-5, -3)).toBe(-8);
    });
  });

  describe('Subtraction', () => {
    test('should subtract two numbers', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
    });

    test('should subtract to negative', () => {
      expect(calculator.subtract(3, 5)).toBe(-2);
    });
  });

  describe('Multiplication', () => {
    test('should multiply two numbers', () => {
      expect(calculator.multiply(7, 8)).toBe(56);
    });

    test('should multiply by zero', () => {
      expect(calculator.multiply(5, 0)).toBe(0);
    });
  });

  describe('Division', () => {
    test('should divide two numbers', () => {
      expect(calculator.divide(20, 4)).toBe(5);
    });

    test('should return error for division by zero', () => {
      expect(calculator.divide(10, 0)).toBe('Error: Division by zero');
    });

    test('should divide to decimal', () => {
      expect(calculator.divide(10, 3)).toBeCloseTo(3.333, 2);
    });
  });
});
