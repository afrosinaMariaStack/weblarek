import type { IProduct } from "../../types/index";
export class Basket {
  private items: IProduct[] = [];

  //Добавить товар в корзину
  addItem(product: IProduct): void {
    if (product.price !== null && !this.hasItem(product.id)) {
      this.items.push(product);
    }
  }
  //Удалить товар из корзины
  removeItem(product: IProduct): void {
    this.items = this.items.filter((item) => item.id !== product.id);
  }

  clear(): void {
    this.items = [];
  }
  //Получить количество товариров в корзине
  getCount(): number {
    return this.items.length;
  }

  getItems(): IProduct[] {
    return this.items;
  }

  // Проверить наличие товара в корзине
  hasItem(id: string): boolean {
    return this.items.some((item) => item.id === id);
  }

  //Получить общую стоимость товаров
  getTotal(): number {
    return this.items.reduce((total, item) => total + (item.price ?? 0), 0);
  }
}
