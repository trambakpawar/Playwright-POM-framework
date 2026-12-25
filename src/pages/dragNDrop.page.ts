import { Page, Locator } from '@playwright/test';

export class DragDropPage {
  readonly page: Page;
  readonly elements: Locator;
  readonly todoList: Locator;
  readonly dropList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.elements = page.locator('.example-box.ng-star-inserted');
    this.todoList = page.locator('#todo-list .example-box');
    this.dropList = page.locator('#drop-list');
  }

  async navigateToDragDropPage() {
    await this.page.goto(
      'https://playground.bondaracademy.com/pages/extra-components/drag-drop',
    );
  }

  async getTotalElements() {
    return await this.elements.count();
  }

  async getElementName(index: number) {
    return await this.elements.nth(index).evaluate((el) =>
      [...el.childNodes]
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((node) => node.textContent?.trim())
        .filter(Boolean)
        .join(' '),
    );
  }

  async deleteAllTodoElements() {
    while ((await this.todoList.count()) > 0) {
      const firstTodo = this.todoList.first();
      const text = await firstTodo.innerText();
      console.log('Deleting the element:', text);
      await firstTodo.locator('button').click();
    }
  }

  async dragAndDropAllElements() {
    while ((await this.todoList.count()) > 0) {
      await this.todoList.first().dragTo(this.dropList);
    }
  }

  async getTodoCount() {
    return await this.todoList.count();
  }

  async getDropListCount() {
    return await this.dropList.locator('.example-box').count();
  }
}
