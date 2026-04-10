import Validator from './js/Validator';

const validator = new Validator();

// Примеры использования
const testUsernames = [
  'JohnDoe',
  'user123',
  'my-user_name',
  '123user',
  'user-',
  'user1234name',
  'русский',
  'a',
];

console.log('=== Username Validator ===\n');

testUsernames.forEach((username) => {
  const isValid = validator.validateUsername(username);
  console.log(`"${username}" -> ${isValid ? '✓ Valid' : '✗ Invalid'}`);
});

// Экспортируем для использования в браузере
if (typeof window !== 'undefined') {
  window.Validator = Validator;
}

export default Validator;
