import type { IBuyer, TBuyerErrors, TPayment } from "../../types/index";

export class BuyersData {
  private payment: TPayment | "" = "";
  private address: string = "";
  private email: string = "";
  private phone: string = "";

  getData(): IBuyer {
    return {
      payment: this.payment as TPayment,
      address: this.address,
      email: this.email,
      phone: this.phone,
    };
  }

  //Проверить данные покупателя
  checkData(): TBuyerErrors {
    const errorsMessages: TBuyerErrors = {};
    if (this.payment.trim().length === 0) {
      errorsMessages.payment = "Не выбран вид оплаты";
    }
    if (this.address.trim().length === 0) {
      errorsMessages.address = "Укажите адрес доставки";
    }
    if (this.email.trim().length === 0) {
      errorsMessages.email = "Укажите адрес электронной почты";
    }
    if (this.phone.trim().length === 0) {
      errorsMessages.phone = "Введите номер телефона";
    }
    return errorsMessages;
  }
  //Сохранить данные покупателя
  saveData(data: Partial<IBuyer>): void {
    if (data.payment !== undefined) {
      this.payment = data.payment;
    }

    if (data.email !== undefined) {
      this.email = data.email;
    }

    if (data.phone !== undefined) {
      this.phone = data.phone;
    }

    if (data.address !== undefined) {
      this.address = data.address;
    }
  }
  removeAllData(): void {
    this.payment = "";
    this.address = "";
    this.email = "";
    this.phone = "";
  }
}
