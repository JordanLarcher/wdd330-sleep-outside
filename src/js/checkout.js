import { loadHeaderFooter, updateCartCount, alertMessage } from './utils.mjs';
import CheckoutProcess from './CheckoutProcess.mjs';
import ExternalServices from './ExternalServices.mjs';

const dataSource = new ExternalServices();

const checkout = new CheckoutProcess(
  'so-cart',
  '.order-summary',
  dataSource
);

async function init() {
  await loadHeaderFooter();
  updateCartCount();
  checkout.init();
  const zipInput = document.querySelector('#zip');

  zipInput.addEventListener('change', () => {
    checkout.calculateOrderTotal();
  });
  const checkoutForm = document.querySelector('#checkout-form');

  checkoutForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
      await checkout.checkout(checkoutForm);
    } catch (error) {

      const message = error.message && typeof error.message === 'object'
        ? Object.values(error.message).join(' ')
        : error.message || 'Sorry, your order could not be completed. Please check your information and try again.';

      alertMessage(message);
    }
  });
}

init();