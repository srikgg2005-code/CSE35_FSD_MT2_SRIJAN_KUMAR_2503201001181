const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const formatPrice = (value) => usd.format(value);

export const formatCategory = (slug) => slug.replaceAll("-", " ");
