


export const generateEmail = async ( nombres: string,  apellidos: string, pool: any ): Promise<string> => {
  
  const firstLetter = nombres.charAt(0).toLowerCase();
  const lastName = apellidos?.split(" ")[0]?.toLowerCase(); //EL ? PARA LO DE UNDEFINED

  let baseEmail = `${firstLetter}${lastName}@mail.com`;
  let email = baseEmail;
  let counter = 1;

  while (true) {
    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) break;

    email = `${firstLetter}${lastName}${counter}@mail.com`;
    counter++;
  }

  return email;
};