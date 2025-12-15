const fs = require('fs');
const { rimraf } = require('rimraf'); 


const folder = './testFolder';
const filePath = `${folder}/test.txt`;

if (fs.existsSync(folder)) {
  fs.rmSync(folder, { recursive: true, force: true });
}

fs.mkdirSync(folder);
console.log('✅ Folder creat:', folder);


fs.writeFileSync(filePath, 'Acesta este un fișier creat pentru test.');
console.log('📝 Fișier creat:', filePath);


rimraf(folder)
  .then(() => {
    console.log('🗑️ Folder șters cu succes!');
  })
  .catch((err) => {
    console.error('❌ Eroare la ștergere:', err);
  });
