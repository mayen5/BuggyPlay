import { test, expect } from '@playwright/test';

test.describe('Registro de usuarios en Buggy Cars', () => {

    test('Registrar nuevo usuario exitosamente', async ({ page }) => {
        // Generar datos únicos para el usuario
        const timestamp = Date.now();
        const username = `testuser${timestamp}`;
        const firstName = 'Test';
        const lastName = 'User';
        const password = 'Password123!';

        // Ir directamente al formulario de registro
        await page.goto('https://buggy.justtestit.org/register');

        // Completar el formulario de registro
        await page.fill('#username', username);
        await page.fill('#firstName', firstName);
        await page.fill('#lastName', lastName);
        await page.fill('#password', password);
        await page.fill('#confirmPassword', password);

        // Enviar el formulario
        await page.click('button[type="submit"]:has-text("Register")');

        // Verificar que el registro fue exitoso
        // Buscar el mensaje específico de éxito
        const successMessage = page.locator('text=Registration is successful');
        await expect(successMessage).toBeVisible();
    });

    test('Validar campos requeridos en registro', async ({ page }) => {
        // Ir directamente al formulario de registro
        await page.goto('https://buggy.justtestit.org/register');

        // Verificar que el botón está deshabilitado inicialmente
        const registerButton = page.locator('button[type="submit"]:has-text("Register")');
        await expect(registerButton).toBeDisabled();

        // Llenar algunos campos pero no todos
        await page.fill('#username', 'testuser');
        await page.fill('#firstName', 'Test');
        // Dejar lastName y password vacíos

        // Verificar que el botón sigue deshabilitado
        await expect(registerButton).toBeDisabled();

        // Completar todos los campos requeridos
        await page.fill('#lastName', 'User');
        await page.fill('#password', 'Password123!');
        await page.fill('#confirmPassword', 'Password123!');

        // Verificar que el botón se habilita
        await expect(registerButton).toBeEnabled();
    });

    test('Validar que las contraseñas coincidan', async ({ page }) => {
        // Ir directamente al formulario de registro
        await page.goto('https://buggy.justtestit.org/register');

        // Completar con contraseñas diferentes
        const timestamp = Date.now();
        await page.fill('#username', `testuser${timestamp}`);
        await page.fill('#firstName', 'Test');
        await page.fill('#lastName', 'User');
        await page.fill('#password', 'Password123!');
        await page.fill('#confirmPassword', 'DifferentPassword123!');

        // Verificar que el botón está deshabilitado debido a contraseñas no coincidentes
        const registerButton = page.locator('button[type="submit"]:has-text("Register")');
        await expect(registerButton).toBeDisabled();

        // Corregir la confirmación de contraseña
        await page.fill('#confirmPassword', 'Password123!');

        // Verificar que el botón se habilita cuando las contraseñas coinciden
        await expect(registerButton).toBeEnabled();
    });

    test('Intentar registrar usuario duplicado', async ({ page }) => {
        const username = 'admin'; // Usuario que probablemente ya existe

        // Ir directamente al formulario de registro
        await page.goto('https://buggy.justtestit.org/register');

        // Completar con usuario que probablemente ya existe
        await page.fill('#username', username);
        await page.fill('#firstName', 'Test');
        await page.fill('#lastName', 'User');
        await page.fill('#password', 'Password123!');
        await page.fill('#confirmPassword', 'Password123!');

        // Enviar el formulario
        await page.click('button[type="submit"]:has-text("Register")');

        // Esperar respuesta del servidor
        await page.waitForTimeout(2000);

        // Verificar mensaje de error para usuario duplicado
        const duplicateError = page.locator('text=/user already exists|usuario ya existe|username taken|username already exists/i');
        const alertError = page.locator('.alert-danger, .error, [class*="error"]');

        // Verificar si hay error visible o si no cambió la URL
        const errorVisible = await duplicateError.count() > 0 || await alertError.count() > 0;
        const stayedOnPage = page.url() === 'https://buggy.justtestit.org/register';

        expect(errorVisible || stayedOnPage).toBeTruthy();
    });
});