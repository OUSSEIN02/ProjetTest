  
  const passwordEl = document.getElementById('password');
  const lengthEl = document.getElementById('length');
  const lengthValueEl = document.getElementById('length-value');
  const uppercaseEl = document.getElementById('uppercase');
  const lowercaseEl = document.getElementById('lowercase');
  const numbersEl = document.getElementById('numbers');
  const symbolsEl = document.getElementById('symbols');
  const generateBtn = document.getElementById('generate-btn');
  const copyBtn = document.getElementById('copy-btn');
  
  
  lengthEl.addEventListener('input', () => {
    lengthValueEl.textContent = lengthEl.value;
  });
  

  generateBtn.addEventListener('click', () => {
    const length = +lengthEl.value;
    const useUppercase = uppercaseEl.checked;
    const useLowercase = lowercaseEl.checked;
    const useNumbers = numbersEl.checked;
    const useSymbols = symbolsEl.checked;
  
   
    if (!useUppercase && !useLowercase && !useNumbers && !useSymbols) {
      alert('Veuillez sélectionner au moins un type de caractère.');
      return;
    }
  
    passwordEl.value = generatePassword(length, useUppercase, useLowercase, useNumbers, useSymbols);
  });
  
 
  function generatePassword(length, includeUpper, includeLower, includeNumbers, includeSymbols) {
    const lowerChars = 'abcdefghijklmnopqrstuvwxyz';
    const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+[]{}|;:,.<>?';
  
    let allChars = '';
    let password = '';
  
    if (includeLower) allChars += lowerChars;
    if (includeUpper) allChars += upperChars;
    if (includeNumbers) allChars += numberChars;
    if (includeSymbols) allChars += symbolChars;
  
    
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * allChars.length);
      password += allChars[randomIndex];
    }
  
    return password;
  }
  
  
  copyBtn.addEventListener('click', () => {
    if (!passwordEl.value) {
      alert('Aucun mot de passe à copier.');
      return;
    }
  
    navigator.clipboard.writeText(passwordEl.value).then(() => {
      copyBtn.textContent = '✅ Copié !';
      setTimeout(() => {
        copyBtn.textContent = '📋 Copier';
      }, 2000);
    }).catch(err => {
      console.error('Erreur lors de la copie :', err);
      alert('Échec de la copie.');
    });
  });