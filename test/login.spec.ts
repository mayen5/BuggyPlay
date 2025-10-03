import { test, expect } from '@playwright/test';

test('Login y Logout en Buggy Cars', async ({ page }) => {
    // Ir directamente a la página de login
    await page.goto('https://buggy.justtestit.org/');

    // Hacer clic en el enlace de Register (que nos lleva a la página de login/registro)
    await page.click('a[href="/register"]');

    // Completar credenciales en el formulario de login (parte superior)
    await page.fill('input[name="login"]', 'umg');
    await page.fill('input[name="password"]', 'UmgSistemas*1');

    // Enviar el formulario de login
    await page.click('button[type="submit"]:has-text("Login")');

    // Esperar a que el login se procese y aparezca el usuario
    // Usamos el selector más específico del span del usuario
    const userElement = page.locator('span.nav-link');
    await expect(userElement).toBeVisible({ timeout: 10000 });

    // Verificar que aparece el usuario logueado
    await expect(userElement).toContainText('UMG');

    // Cerrar sesión clickeando en el nombre del usuario
    await page.click('span.nav-link');

    // Esperar a que procese el logout
    await page.waitForTimeout(1000);

    // Verificar que regresamos al estado no autenticado
    // Verificar que estamos en la página principal sin usuario logueado
    await page.goto('https://buggy.justtestit.org/');

    // El enlace de Register debe estar visible (estado no autenticado)
    await expect(page.locator('a[href="/register"]')).toBeVisible();

    // No debe estar el span del usuario logueado
    await expect(page.locator('span.nav-link')).not.toBeVisible();
});
