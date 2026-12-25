import { test, expect } from '@playwright/test';
import { DragDropPage } from '../../../src/pages/dragNDrop.page';
test('Drag and Drop all elements', async ({ page }) => {
  const dragDropPage = new DragDropPage(page);

  // Navigate to page
  await dragDropPage.navigateToDragDropPage();

  // Verify page title and URL
  await expect(page).toHaveTitle('ui-playground-bondaracademy');
  await expect(page).toHaveURL(/\/drag-drop$/);

  // Get total elements
  const count = await dragDropPage.getTotalElements();
  console.log('Total elements:', count);

  // Print element names
  for (let i = 0; i < count; i++) {
    const productName = await dragDropPage.getElementName(i);
    console.log(`Element ${i + 1}: ${productName}`);
  }

  // Drag and drop all elements
  await dragDropPage.dragAndDropAllElements();

  // Verify all elements are moved
  await expect(dragDropPage.todoList).toHaveCount(0);
  await expect(dragDropPage.dropList.locator('.example-box')).toHaveCount(
    count,
  );
  console.log('All elements are shifted successfully!');
});
