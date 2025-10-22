import JSEncrypt from 'jsencrypt';

export const publicKey =
  'MEgCQQCRxQDatBd9gI1+sJs59CLZRcEHkZvfaUCluXknzRUkiVqkd8+j4ay+uNmCRFRSuZZ+zJHNtznh6y9R+HmRBUkfAgMBAAE=';

export function RsaEncrypt(data: string) {
  const encryptor = new JSEncrypt();
  encryptor.setPublicKey(publicKey);
  // const plainText = typeof data === 'object' ? JSON.stringify(data) : String(data);

  const encrypted = encryptor.encrypt(data);
  return encrypted; // base64 字符串
}
