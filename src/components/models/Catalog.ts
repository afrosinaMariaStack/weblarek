import { IProduct } from "../../types/index";

export class Catolog {
  private products: IProduct[] = [];
  private preview: IProduct | undefined = undefined;

  // Получает массив всех товаров
  getProducts(): IProduct[] {
    return this.products;
  }

  //Сохраняет массив товаров
  setProducts(products: IProduct[]): void {
    const selectedId = this.preview?.id;
    this.products = products;
    this.preview = selectedId ? this.getProductById(selectedId) : undefined;
  }

  //Получает товар товар Id
  getProductById(id: string): IProduct | undefined {
    return this.products.find((product) => product.id === id);
  }
  //Получает выбранный товар
  getPreview(): IProduct | undefined {
    return this.preview;
  }

  //Сохраняет выбранный товар
  setPreview(product: IProduct): void {
    this.preview = product;
  }
}
