import "./scss/styles.scss";
import { Api } from "./components/base/Api";
import { WebLarekApi } from "./components/WebLarekApi";
import { Catalog } from "./components/models/Catalog";
import { Basket } from "./components/models/Basket";
import { BuyersData } from "./components/models/BuyersData";
import { API_URL } from "./utils/constants";
import { apiProducts } from "./utils/data";

const catalog = new Catalog();
const basket = new Basket();
const buyersData = new BuyersData();

catalog.setProducts(apiProducts.items);
console.log("Товары каталога:", catalog.getProducts());
const product = catalog.getProductById(apiProducts.items[0].id);
console.log("Результат поиска товара по id:", product);

if (product) {
  catalog.setPreview(product);
}

console.log("Товар для просмотра:", catalog.getPreview());

const productForBasket = apiProducts.items
  .filter((item) => item.price !== null)
  .slice(0, 3);

productForBasket.forEach((item) => {
  basket.addItem(item);
});

console.log("Товары в корзине:", basket.getItems());
console.log("Количество товаров:", basket.getCount());
console.log("Стоимость корзины:", basket.getTotal());

console.log("Есть ли товар в корзине:", basket.hasItem(productForBasket[0].id));
console.log(
  "Есть ли товар в корзине после удаления:",
  basket.hasItem(productForBasket[0].id),
);
console.log("Товары в корзине:", basket.getItems());
console.log("Количество товаров:", basket.getCount());
console.log("Стоимость корзины:", basket.getTotal());

basket.removeItem(productForBasket[0]);
console.log("Корзина после удаления одного товара:", basket.getItems());
console.log("Количество товаров после удаления:", basket.getCount());

basket.clear();
console.log("Количество товаров после очистки:", basket.getCount());
console.log("Корзина после очистки:", basket.getItems());

buyersData.saveData({
  payment: "card",
  email: "test@test.ru",
  phone: "+71234567890",
  address: "Москва, улица Примерная, 1",
});

console.log("Данные покупателя:", buyersData.getData());
console.log("Ошибки заполнения:", buyersData.checkData());

buyersData.removeAllData();

console.log("Данные после очистки:", buyersData.getData());
console.log("Ошибки после очистки:", buyersData.checkData());

const api = new Api(API_URL);
const webLarekApi = new WebLarekApi(api);

webLarekApi
  .getProducts()
  .then((response) => {
    catalog.setProducts(response.items);
    console.log("Товары, полученные с сервера:", catalog.getProducts());
  })
  .catch((error) => {
    console.error("Ошибка при загрузке товаров:", error);
  });
