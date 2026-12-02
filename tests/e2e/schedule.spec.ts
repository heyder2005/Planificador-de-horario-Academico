// ============================================================
// ARCHIVO:    tests/e2e/schedule.spec.ts
// FUNCIÓN:    prueba de extremo a extremo de la pantalla semanal de Kairo.
// CONTIENE:   carga de la página, choque visible, detalle de un evento,
//             navegación de semana y creación de un evento.
// ASIGNACIÓN: Sprint 2 · reemplaza la prueba de la plantilla de tareas.
// EJECUTA:    con `npm run test:e2e` (Playwright levanta API, base y build).
// DÓNDE CAMBIAR: si cambias un texto visible o el nombre de un botón, actualiza
//                el selector correspondiente aquí.
// ============================================================
import { expect, test } from '@playwright/test';

test('la vista semanal muestra materias y advierte el choque', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tu semana, sin choques.');
  await expect(page.getByText('Choque detectado')).toBeVisible();
  await expect(page.getByText(/Parcial de Cálculo III.*se cruza con Parcial de Física II/)).toBeVisible();
  await expect(page.getByRole('button', { name: /Cálculo III.*lunes/i }).first()).toBeVisible();
});

test('abre el detalle de un evento y explica el choque', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: /Parcial de Cálculo III/ }).first().click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('heading', { name: 'Parcial de Cálculo III' })).toBeVisible();
  await expect(dialog.getByText(/Se cruza con Parcial de Física II/)).toBeVisible();

  await dialog.getByRole('button', { name: 'Cerrar', exact: true }).click();
  await expect(dialog).not.toBeVisible();
});

test('navega a la semana siguiente y vuelve a la actual', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Semana siguiente' }).click();
  await expect(page.getByRole('button', { name: '7 dic – 13 dic 2026' })).toBeVisible();

  await page.getByRole('button', { name: 'Semana anterior' }).click();
  await expect(page.getByRole('button', { name: '30 nov – 6 dic 2026' })).toBeVisible();
});

test('agrega un evento y lo muestra en la semana', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Nuevo evento' }).first().click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  await dialog.getByLabel('Título').fill('Repaso de cálculo');
  await dialog.getByLabel('Materia').fill('Cálculo III');
  await dialog.getByRole('button', { name: 'Guardar evento' }).click();

  await expect(dialog).not.toBeVisible();
  await expect(page.getByRole('button', { name: /Repaso de cálculo/ }).first()).toBeVisible();
});
