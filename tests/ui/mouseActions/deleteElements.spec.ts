import { test, expect } from '@playwright/test';
import { DragDropPage } from '../../../src/pages/dragNDrop.page';

test('Delete all elements from Todo list', async ({ page }) => {
  const dragDropPage = new DragDropPage(page);

  // Navigate to page
  await dragDropPage.navigateToDragDropPage();

  // Get total elements
  const count = await dragDropPage.getTotalElements();
  console.log('Total elements:', count);

  // Delete all Todo elements
  await dragDropPage.deleteAllTodoElements();

  // Verify all elements are deleted
  await expect(dragDropPage.todoList).toHaveCount(0);
  console.log('All elements are deleted successfully!');
});
