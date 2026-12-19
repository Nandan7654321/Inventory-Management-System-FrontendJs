export function validateCategory(values) {
  const errors = {};
  const name = values.categoryName.trim();
  const description = values.description.trim();

  if (name === "") {
    errors.categoryName = "Category name is required.";
  } else if (name.length < 3 || name.length > 60) {
    errors.categoryName = "Category name must be between 3 and 60 characters.";
  }

  if (description.length > 250) {
    errors.description = "Description cannot be longer than 250 characters.";
  }

  return errors;
}

// rules and error handling for the validate product
export function validateProduct(values) {
  const errors = {};

  const code = values.productCode.trim();
  if (code === "") {
    errors.productCode = "Product code is required.";
  } else if (code.length < 2 || code.length > 30) {
    errors.productCode = "Product code must be between 2 and 30 characters.";
  } else if (!/^[A-Za-z0-9_-]+$/.test(code)) {
    errors.productCode =
      "Product code can contain only letters, numbers, hyphens and underscores.";
  }

  const name = values.productName.trim();
  if (name === "") {
    errors.productName = "Product name is required.";
  } else if (name.length < 3 || name.length > 100) {
    errors.productName = "Product name must be between 3 and 100 characters.";
  }

  if (values.description.trim().length > 250) {
    errors.description = "Description cannot be longer than 250 characters.";
  }

  const price = values.unitPrice.trim();
  if (price === "") {
    errors.unitPrice = "Unit price is required.";
  } else if (!/^-?\d+(\.\d+)?$/.test(price)) {
    errors.unitPrice = "Unit price must be a number, for example 99.50.";
  } else if (Number(price) < 0) {
    errors.unitPrice = "Unit price cannot be negative.";
  } else if (price.includes(".") && price.split(".")[1].length > 2) {
    errors.unitPrice = "Unit price can have at most two decimal places.";
  } else if (Number(price) > 999999999.99) {
    errors.unitPrice = "Unit price is too large.";
  }

  const quantity = values.quantity.trim();
  if (quantity === "") {
    errors.quantity = "Quantity is required.";
  } else if (!/^-?\d+$/.test(quantity)) {
    errors.quantity = "Quantity must be a whole number.";
  } else if (Number(quantity) < 0) {
    errors.quantity = "Quantity cannot be negative.";
  } else if (Number(quantity) > 2147483647) {
    errors.quantity = "Quantity is too large.";
  }

  if (values.categoryId === "") {
    errors.categoryId = "Category is required.";
  }

  return errors;
}
