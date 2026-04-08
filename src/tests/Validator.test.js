import Validator from '../js/Validator';

describe('Validator class', () => {
  let validator;

  beforeEach(() => {
    validator = new Validator();
  });

  describe('validateUsername method', () => {
    test('should return true for valid username with only letters', () => {
      expect(validator.validateUsername('John')).toBe(true);
      expect(validator.validateUsername('Alice')).toBe(true);
      expect(validator.validateUsername('user')).toBe(true);
    });

    test('should return true for valid username with letters and numbers (not at ends)', () => {
      expect(validator.validateUsername('Joh123n')).toBe(true);
      expect(validator.validateUsername('us42er')).toBe(true);
      expect(validator.validateUsername('a1b2c3d')).toBe(true);
      expect(validator.validateUsername('user123name')).toBe(true);
    });

    test('should return true for valid username with hyphens and underscores', () => {
      expect(validator.validateUsername('user-name')).toBe(true);
      expect(validator.validateUsername('user_name')).toBe(true);
      expect(validator.validateUsername('my-user-name')).toBe(true);
      expect(validator.validateUsername('my_user_name')).toBe(true);
    });

    test('should return true for valid username with mixed allowed characters', () => {
      expect(validator.validateUsername('John-Doe_123name')).toBe(true);
      expect(validator.validateUsername('user_name-123test')).toBe(true);
      expect(validator.validateUsername('a-b_c-d_1e')).toBe(true);
      expect(validator.validateUsername('John_Doe-42Test')).toBe(true);
    });

    test('should return true for single character username', () => {
      expect(validator.validateUsername('a')).toBe(true);
      expect(validator.validateUsername('Z')).toBe(true);
    });

    test('should return false for username starting with digit', () => {
      expect(validator.validateUsername('123user')).toBe(false);
      expect(validator.validateUsername('1user')).toBe(false);
      expect(validator.validateUsername('42John')).toBe(false);
    });

    test('should return false for username ending with digit', () => {
      expect(validator.validateUsername('user123')).toBe(false);
      expect(validator.validateUsername('user1')).toBe(false);
      expect(validator.validateUsername('name42')).toBe(false);
      expect(validator.validateUsername('John123')).toBe(false);
    });

    test('should return false for username starting with hyphen', () => {
      expect(validator.validateUsername('-username')).toBe(false);
      expect(validator.validateUsername('-user')).toBe(false);
    });

    test('should return false for username ending with hyphen', () => {
      expect(validator.validateUsername('username-')).toBe(false);
      expect(validator.validateUsername('user-')).toBe(false);
    });

    test('should return false for username starting with underscore', () => {
      expect(validator.validateUsername('_username')).toBe(false);
      expect(validator.validateUsername('_user')).toBe(false);
    });

    test('should return false for username ending with underscore', () => {
      expect(validator.validateUsername('username_')).toBe(false);
      expect(validator.validateUsername('user_')).toBe(false);
    });

    test('should return false for username with 4 or more consecutive digits', () => {
      expect(validator.validateUsername('user1234name')).toBe(false);
      expect(validator.validateUsername('user12345')).toBe(false);
      expect(validator.validateUsername('12345user')).toBe(false);
      expect(validator.validateUsername('a1234b')).toBe(false);
      expect(validator.validateUsername('ab12345cd')).toBe(false);
    });

    test('should return true for username with exactly 3 consecutive digits', () => {
      expect(validator.validateUsername('user123name')).toBe(true);
      expect(validator.validateUsername('a123b')).toBe(true);
      expect(validator.validateUsername('ab123cd')).toBe(true);
    });

    test('should return false for username with 3 consecutive digits at the end', () => {
      expect(validator.validateUsername('name123')).toBe(false);
    });

    test('should return false for username with 3 consecutive digits at the start', () => {
      expect(validator.validateUsername('123name')).toBe(false);
    });

    test('should return false for username with invalid characters', () => {
      expect(validator.validateUsername('user@name')).toBe(false);
      expect(validator.validateUsername('user#name')).toBe(false);
      expect(validator.validateUsername('user name')).toBe(false);
      expect(validator.validateUsername('user!name')).toBe(false);
      expect(validator.validateUsername('русский')).toBe(false);
      expect(validator.validateUsername('😀user')).toBe(false);
      expect(validator.validateUsername('user$name')).toBe(false);
    });

    test('should return false for empty string', () => {
      expect(validator.validateUsername('')).toBe(false);
    });

    test('should return false for non-string input', () => {
      expect(validator.validateUsername(null)).toBe(false);
      expect(validator.validateUsername(undefined)).toBe(false);
      expect(validator.validateUsername(123)).toBe(false);
      expect(validator.validateUsername({})).toBe(false);
      expect(validator.validateUsername([])).toBe(false);
    });

    test('should handle complex valid usernames correctly', () => {
      expect(validator.validateUsername('User123Name')).toBe(true);
      expect(validator.validateUsername('my-valid_username')).toBe(true);
      expect(validator.validateUsername('my-valid_username123test')).toBe(true);
      expect(validator.validateUsername('a1b2c3d4e')).toBe(true);
      expect(validator.validateUsername('Test-123_Name')).toBe(true);
      // Исправлено: имя не должно заканчиваться на цифру
      expect(validator.validateUsername('A1_B2-C3_D4E')).toBe(true);
      expect(validator.validateUsername('A1_B2-C3_D4F')).toBe(true);
    });

    test('should return false for username with digits only', () => {
      expect(validator.validateUsername('123')).toBe(false);
      expect(validator.validateUsername('1')).toBe(false);
      expect(validator.validateUsername('123456')).toBe(false);
    });

    test('should return false for username with hyphen or underscore only', () => {
      expect(validator.validateUsername('-')).toBe(false);
      expect(validator.validateUsername('_')).toBe(false);
      expect(validator.validateUsername('--')).toBe(false);
      expect(validator.validateUsername('__')).toBe(false);
      expect(validator.validateUsername('-_')).toBe(false);
    });

    test('should return false for username with digits at both start and end', () => {
      expect(validator.validateUsername('1user2')).toBe(false);
      expect(validator.validateUsername('123user456')).toBe(false);
    });

    test('should return true for valid username with underscores and hyphens inside', () => {
      expect(validator.validateUsername('hello_world')).toBe(true);
      expect(validator.validateUsername('hello-world')).toBe(true);
      expect(validator.validateUsername('hello_world-123test')).toBe(true);
      expect(validator.validateUsername('test-123_test')).toBe(true);
    });
  });
});