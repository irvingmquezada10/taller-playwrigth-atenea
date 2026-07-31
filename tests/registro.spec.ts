import { test, expect } from '@playwright/test';

//Sirve para separar la funcionalidad de los Casos de Prueba
//test.describe

test('TC_01 Verificacion de elementos visuales en la pagina principal', async ({ page }) => {
  //Sirve para saber si la pagina esta disponible y goto para ir a una URL
  await page.goto('http://localhost:3000/');
  //Permitir esperar 5 seg para no hacer nada en la pag
  await expect(page.locator('input[name="firstName"]')).toBeVisible();
  await expect(page.locator('input[name="lastName"]')).toBeVisible();
  await expect(page.locator('input[name="email"]')).toBeVisible();
  await expect(page.locator('input[name="password"]')).toBeVisible();
  await expect(page.getByTestId('boton-registrarse')).toBeVisible();
 // sirve para el tiempo de abrir la pagina a 5 segundos
//  await page.waitForTimeout(5000);

  // Espera a que el titulo tenga una parte de una palabra
  //await expect(page).toHaveTitle(/Playwright/);
});

test('TC_02 Verificar boton de registro esta inhabilitado por defecto', async ({ page }) => {
  //Caso de prueba para verificar que no esta habilitado el botonn
  await page.goto('http://localhost:3000/');
  await expect(page.getByTestId('boton-registrarse')).toBeDisabled();
});

test('TC_03 Verificar que el boton se habilita al completar los campos', async ({ page }) => {
  //Caso de prueba para verificar que se habilite el boton
  await page.goto('http://localhost:3000/');
  await page.locator('input[name=firstName]').fill('Lizette');
  await page.locator('input[name=lastName]').fill('Hernandez');
  await page.locator('input[name=email]').fill('lizette.gh@example.com');
  await page.locator('input[name=password]').fill('password123');
  await expect(page.getByTestId('boton-registrarse')).toBeEnabled();


});

test('TC_04 Verificar direccionamiento a pag de inciio de sesion', async ({ page }) => {
  //Caso de prueba para verificar que se direccione al hacer click en registro
  await page.goto('http://localhost:3000/');
  //sirve para validar que al dar clic en registrar redirecciones al inicio de sesion
  await page.getByTestId('boton-login-header-signup').click();
  //sirve para validar que la url contenga ese valor
  await expect(page).toHaveURL('http://localhost:3000/login');
  await page.waitForTimeout(5000);
});

test('TC_05 Verificar registro exitoso con datos validos', async ({ page }) => {
  //Caso de prueba para verificar que se direccione al hacer click en registro
  await page.goto('http://localhost:3000/');
  await page.locator('input[name=firstName]').fill('Lizette');
  await page.locator('input[name=lastName]').fill('Gomez');
  //Funciona el metodo Datenow para tomar la fecha o dia del dia que se esta registrando para quese genere uno diferente
  await page.locator('input[name=email]').fill('lizette.ggomez'+Date.now().toString()+'@prueba.com');
  await page.locator('input[name=password]').fill('password1');
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Registro exitoso')).toBeVisible();
});


test('TC_06 Verificar que un usuario no pueda registrase con un email existente', async ({ page }) => {
  //Caso de prueba para verificar que se direccione al hacer click en registro
  const email='lizette.ggomez'+Date.now().toString()+'@prueba.com'
  await page.goto('http://localhost:3000/');
  await page.locator('input[name=firstName]').fill('Lizette');
  await page.locator('input[name=lastName]').fill('Gomez');
  await page.locator('input[name=email]').fill(email);
  await page.locator('input[name=password]').fill('password1');
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Registro exitoso')).toBeVisible();
  //vuelve a ejecutar la misma accion
   await page.goto('http://localhost:3000/');
  await page.locator('input[name=firstName]').fill('Lizette');
  await page.locator('input[name=lastName]').fill('Gomez');
  await page.locator('input[name=email]').fill(email);
  await page.locator('input[name=password]').fill('password1');
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Email already in use')).toBeVisible();
// funciona el not para que no aparezca el mensaje
  await expect(page.getByText('Registro exitoso')).not.toBeVisible();
});

//test('get started link', async ({ page }) => {
  
 // await page.goto('https://playwright.dev/');

  // Obtiene el elemento co getByRole y .clic para la accion
 //await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  //await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
//});
