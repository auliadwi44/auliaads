export const gabungProfil = (
  dataAkun: { id: number; username: string; password: string },
  kontak: { email: string; kota: string }
) => {
  const gabungan = {
    ...dataAkun,
    ...kontak,
  };

  const { password, ...profilAman } = gabungan;

  return profilAman;
};