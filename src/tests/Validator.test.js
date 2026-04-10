import Validator from '../js/Validator';

describe('Validator class', () => {
  let validator;

  beforeEach(() => {
    validator = new Validator();
  });

  describe('validateUsername method', () => {
    // Data-driven тесты для валидных имен
    describe('valid usernames', () => {
      const validTestCases = [
        { name: 'only letters', username: 'John', description: 'simple name' },
        { name: 'only letters', username: 'Alice', description: 'another name' },
        { name: 'only letters', username: 'user', description: 'lowercase name' },
        { name: 'letters and numbers (not at ends)', username: 'Joh123n', description: 'numbers in middle' },
        { name: 'letters and numbers (not at ends)', username: 'us42er', description: 'numbers in middle 2' },
        { name: 'letters and numbers (not at ends)', username: 'a1b2c3d', description: 'alternating numbers' },
        { name: 'letters and numbers (not at ends)', username: 'user123name', description: 'numbers block' },
        { name: 'hyphens and underscores', username: 'user-name', description: 'with hyphen' },
        { name: 'hyphens and underscores', username: 'user_name', description: 'with underscore' },
        { name: 'hyphens and underscores', username: 'my-user-name', description: 'multiple hyphens' },
        { name: 'hyphens and underscores', username: 'my_user_name', description: 'multiple underscores' },
        { name: 'mixed allowed characters', username: 'John-Doe_123name', description: 'complex pattern 1' },
        { name: 'mixed allowed characters', username: 'user_name-123test', description: 'complex pattern 2' },
        { name: 'mixed allowed characters', username: 'a-b_c-d_1e', description: 'complex pattern 3' },
        { name: 'mixed allowed characters', username: 'John_Doe-42Test', description: 'complex pattern 4' },
        { name: 'single character', username: 'a', description: 'single letter' },
        { name: 'single character', username: 'Z', description: 'single uppercase' },
        { name: 'exactly 3 consecutive digits', username: 'user123name', description: 'three digits inside' },
        { name: 'exactly 3 consecutive digits', username: 'a123b', description: 'three digits between letters' },
        { name: 'exactly 3 consecutive digits', username: 'ab123cd', description: 'three digits with surrounding' },
        { name: 'complex valid usernames', username: 'User123Name', description: 'mixed case with numbers' },
        { name: 'complex valid usernames', username: 'my-valid_username', description: 'hyphens and underscores' },
        { name: 'complex valid usernames', username: 'my-valid_username123test', description: 'with numbers block' },
        { name: 'complex valid usernames', username: 'a1b2c3d4e', description: 'alternating ending with letter' },
        { name: 'complex valid usernames', username: 'Test-123_Name', description: 'complex with hyphen' },
        { name: 'complex valid usernames', username: 'A1_B2-C3_D4E', description: 'complex pattern ending letter' },
        { name: 'complex valid usernames', username: 'A1_B2-C3_D4F', description: 'complex pattern ending letter 2' },
        { name: 'underscores and hyphens inside', username: 'hello_world', description: 'underscore between words' },
        { name: 'underscores and hyphens inside', username: 'hello-world', description: 'hyphen between words' },
        { name: 'underscores and hyphens inside', username: 'hello_world-123test', description: 'mixed with numbers' },
        { name: 'underscores and hyphens inside', username: 'test-123_test', description: 'mixed pattern' },
      ];

      validTestCases.forEach(({ username, description }) => {
        test(`should return true for ${description}: "${username}"`, () => {
          expect(validator.validateUsername(username)).toBe(true);
        });
      });
    });

    // Data-driven тесты для невалидных имен
    describe('invalid usernames', () => {
      const invalidTestCases = [
        { name: 'starting with digit', username: '123user', description: 'starts with 123' },
        { name: 'starting with digit', username: '1user', description: 'starts with 1' },
        { name: 'starting with digit', username: '42John', description: 'starts with 42' },
        { name: 'ending with digit', username: 'user123', description: 'ends with 123' },
        { name: 'ending with digit', username: 'user1', description: 'ends with 1' },
        { name: 'ending with digit', username: 'name42', description: 'ends with 42' },
        { name: 'ending with digit', username: 'John123', description: 'ends with 123' },
        { name: 'starting with hyphen', username: '-username', description: 'starts with hyphen' },
        { name: 'starting with hyphen', username: '-user', description: 'starts with hyphen short' },
        { name: 'ending with hyphen', username: 'username-', description: 'ends with hyphen' },
        { name: 'ending with hyphen', username: 'user-', description: 'ends with hyphen short' },
        { name: 'starting with underscore', username: '_username', description: 'starts with underscore' },
        { name: 'starting with underscore', username: '_user', description: 'starts with underscore short' },
        { name: 'ending with underscore', username: 'username_', description: 'ends with underscore' },
        { name: 'ending with underscore', username: 'user_', description: 'ends with underscore short' },
        { name: '4 or more consecutive digits', username: 'user1234name', description: 'four digits inside' },
        { name: '4 or more consecutive digits', username: 'user12345', description: 'five digits at end' },
        { name: '4 or more consecutive digits', username: '12345user', description: 'five digits at start' },
        { name: '4 or more consecutive digits', username: 'a1234b', description: 'four digits between letters' },
        { name: '4 or more consecutive digits', username: 'ab12345cd', description: 'five digits between letters' },
        { name: '3 consecutive digits at end', username: 'name123', description: 'three digits at end' },
        { name: '3 consecutive digits at start', username: '123name', description: 'three digits at start' },
        { name: 'invalid characters', username: 'user@name', description: 'contains @' },
        { name: 'invalid characters', username: 'user#name', description: 'contains #' },
        { name: 'invalid characters', username: 'user name', description: 'contains space' },
        { name: 'invalid characters', username: 'user!name', description: 'contains !' },
        { name: 'invalid characters', username: 'русский', description: 'cyrillic letters' },
        { name: 'invalid characters', username: '😀user', description: 'contains emoji' },
        { name: 'invalid characters', username: 'user$name', description: 'contains $' },
        { name: 'empty string', username: '', description: 'empty' },
        { name: 'non-string input', username: null, description: 'null' },
        { name: 'non-string input', username: undefined, description: 'undefined' },
        { name: 'non-string input', username: 123, description: 'number' },
        { name: 'non-string input', username: {}, description: 'object' },
        { name: 'non-string input', username: [], description: 'array' },
        { name: 'digits only', username: '123', description: 'three digits' },
        { name: 'digits only', username: '1', description: 'single digit' },
        { name: 'digits only', username: '123456', description: 'multiple digits' },
        { name: 'hyphen or underscore only', username: '-', description: 'single hyphen' },
        { name: 'hyphen or underscore only', username: '_', description: 'single underscore' },
        { name: 'hyphen or underscore only', username: '--', description: 'multiple hyphens' },
        { name: 'hyphen or underscore only', username: '__', description: 'multiple underscores' },
        { name: 'hyphen or underscore only', username: '-_', description: 'mixed symbols' },
        { name: 'digits at both start and end', username: '1user2', description: 'digit start and end' },
        { name: 'digits at both start and end', username: '123user456', description: 'multiple digits both ends' },
      ];

      invalidTestCases.forEach(({ username, description }) => {
        test(`should return false for ${description}: "${username}"`, () => {
          expect(validator.validateUsername(username)).toBe(false);
        });
      });
    });
  });
});
