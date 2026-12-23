// Benefits widget data
var benefitsData = [{
  discount: '$10 off',
  category: 'Specialties',
  bg: 'var(--color-purple-100)',
  hasIcon: true,
  status: 'available'
}, {
  discount: 'FREE',
  category: 'Desert',
  bg: 'var(--color-benefits)',
  hasIcon: false,
  status: 'available'
}, {
  discount: '$5 off',
  category: 'Add-ons',
  bg: 'var(--color-purple-100)',
  hasIcon: true,
  status: 'available'
}, {
  discount: '$30 off',
  category: 'Meals',
  bg: 'var(--color-benefits)',
  hasIcon: false,
  status: 'applied'
}];
Object.assign(window, {
  benefitsData
});