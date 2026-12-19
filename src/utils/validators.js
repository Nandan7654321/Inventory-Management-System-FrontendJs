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
