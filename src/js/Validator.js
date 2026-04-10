export default class Validator {
  validateUsername(username) {
    if (typeof username !== 'string' || username.length === 0) {
      return false;
    }

    // Проверка на допустимые символы
    if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
      return false;
    }

    // Проверка на начало и конец (должны быть буквами)
    if (!/^[a-zA-Z]/.test(username) || !/[a-zA-Z]$/.test(username)) {
      return false;
    }

    // Проверка на 4 и более цифры подряд
    if (/[0-9]{4,}/.test(username)) {
      return false;
    }

    return true;
  }
}
