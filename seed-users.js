const bcrypt = require('bcryptjs');
const pool = require('./db');

(async () => {
  const admins = [
    { nome: 'Cristóvão Assunção', email: 'cristovao.assuncao@fieb.org.br', senha: '123456', tipo: 'Administrador' },
    { nome: 'Daniele Virgens', email: 'daniele.virgens@fieb.org.br', senha: '123456', tipo: 'Administrador' },
    { nome: 'Celso Barreto', email: 'celsosilva@fieb.org.br', senha: '123456', tipo: 'Administrador' }
  ];

  for (const user of admins) {
    const hash = await bcrypt.hash(user.senha, 10);
    await pool.query(
      'INSERT INTO usuarios (nome, email, senha, tipo) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE senha = VALUES(senha)',
      [user.nome, user.email, hash, user.tipo]
    );
    console.log(`Usuário ${user.email} inserido com hash.`);
  }

  console.log('Admins prontos!');
  process.exit();
})();
