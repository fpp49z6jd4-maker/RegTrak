// @polaris/generated — edit with caution
import {
  isValidUUID,
  toCamelCase,
  toKebabCase,
  toPascalCase,
  truncate,
  normalizeWhitespace,
} from './string.utils';

describe('toKebabCase', () => {
  it('converts camelCase to kebab-case', () => {
    expect(toKebabCase('helloWorld')).toBe('hello-world');
  });

  it('converts spaces to hyphens', () => {
    expect(toKebabCase('hello world')).toBe('hello-world');
  });

  it('handles already kebab-cased strings', () => {
    expect(toKebabCase('hello-world')).toBe('hello-world');
  });
});

describe('toPascalCase', () => {
  it('converts kebab-case to PascalCase', () => {
    expect(toPascalCase('hello-world')).toBe('HelloWorld');
  });

  it('converts snake_case to PascalCase', () => {
    expect(toPascalCase('hello_world')).toBe('HelloWorld');
  });
});

describe('toCamelCase', () => {
  it('converts kebab-case to camelCase', () => {
    expect(toCamelCase('hello-world')).toBe('helloWorld');
  });

  it('lowercases the first letter of PascalCase', () => {
    expect(toCamelCase('HelloWorld')).toBe('helloWorld');
  });
});

describe('truncate', () => {
  it('returns original string when within limit', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('truncates long strings with default ellipsis', () => {
    expect(truncate('hello world', 8)).toBe('hello...');
  });

  it('supports a custom ellipsis character', () => {
    expect(truncate('hello world', 7, '…')).toBe('hello w…');
  });
});

describe('isValidUUID', () => {
  it('returns true for a valid UUID v4', () => {
    expect(isValidUUID('f47ac10b-58cc-4372-a567-0e02b2c3d479')).toBe(true);
  });

  it('returns false for invalid strings', () => {
    expect(isValidUUID('not-a-uuid')).toBe(false);
    expect(isValidUUID('')).toBe(false);
  });
});

describe('normalizeWhitespace', () => {
  it('trims leading and trailing whitespace', () => {
    expect(normalizeWhitespace('  hello  ')).toBe('hello');
  });

  it('collapses multiple internal spaces', () => {
    expect(normalizeWhitespace('hello   world')).toBe('hello world');
  });
});
