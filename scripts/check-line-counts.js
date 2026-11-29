const fs = require('fs');
const path = require('path');

const files = [
  // Combos
  'src/components/combos/builder/AdminComboBuilder.tsx',
  'src/components/combos/builder/ProductSearchModal.tsx',
  'src/components/combos/builder/ProductSearchItemRow.tsx',
  'src/components/combos/builder/comboBuilderApi.ts',
  'src/components/combos/builder/mockCatalogWithVariants.ts',
  'src/components/combos/builder/types.ts',
  'src/components/combos/mockCombos.ts',

  // Attributes
  'src/components/attributes/types.ts',
  'src/components/attributes/mockAttributes.ts',
  'src/components/attributes/AttributeFilterBar.tsx',
  'src/components/attributes/AttributeTableHeader.tsx',
  'src/components/attributes/AttributeTableRow.tsx',
  'src/components/attributes/AttributePagination.tsx',
  'src/components/attributes/AttributeGeneralInfoCard.tsx',
  'src/components/attributes/AttributeValueCard.tsx',
  'src/components/attributes/AttributeFormModal.tsx',
  'src/components/attributes/AttributeDetailModal.tsx',
  'src/components/attributes/AttributeDeleteModal.tsx',
  'src/components/attributes/AttributeListContent.tsx',
  'src/components/products/add-product/ProductAttributeSection.tsx',
  'src/services/attributeAdminService.ts',

  // Tags
  'src/components/tags/types.ts',
  'src/components/tags/mockTags.ts',
  'src/components/tags/TagFilterBar.tsx',
  'src/components/tags/TagTableHeader.tsx',
  'src/components/tags/TagTableRow.tsx',
  'src/components/tags/TagPagination.tsx',
  'src/components/tags/TagFormModal.tsx',
  'src/components/tags/TagDetailModal.tsx',
  'src/components/tags/TagDeleteModal.tsx',
  'src/components/tags/TagListContent.tsx',
  'src/components/products/add-product/ProductTagSection.tsx',
  'src/services/tagAdminService.ts',

  // Reviews
  'src/components/reviews/types.ts',
  'src/components/reviews/mockReviews.ts',
  'src/components/reviews/ReviewFilterBar.tsx',
  'src/components/reviews/ReviewTableHeader.tsx',
  'src/components/reviews/ReviewTableRow.tsx',
  'src/components/reviews/ReviewStatusDropdown.tsx',
  'src/components/reviews/ReviewPagination.tsx',
  'src/components/reviews/ReviewFormModal.tsx',
  'src/components/reviews/ReviewDeleteModal.tsx',
  'src/components/reviews/ReviewListContent.tsx',
  'src/services/reviewAdminService.ts',

  // FAQs / Q&A
  'src/components/faqs/types.ts',
  'src/components/faqs/mockFaqs.ts',
  'src/components/faqs/FaqFilterBar.tsx',
  'src/components/faqs/FaqTableHeader.tsx',
  'src/components/faqs/FaqTableRow.tsx',
  'src/components/faqs/FaqTableSkeletons.tsx',
  'src/components/faqs/FaqEmptyState.tsx',
  'src/components/faqs/FaqPagination.tsx',
  'src/components/faqs/FaqBulkActionBar.tsx',
  'src/components/faqs/FaqFormModal.tsx',
  'src/components/faqs/FaqDeleteModal.tsx',
  'src/components/faqs/FaqListContent.tsx',
  'src/services/faqAdminService.ts',
];

let allValid = true;
console.log('--- SYSTEM FILES LINE COUNT AUDIT ---');
for (const relPath of files) {
  const fullPath = path.resolve(__dirname, '..', relPath);
  if (fs.existsSync(fullPath)) {
    const lines = fs.readFileSync(fullPath, 'utf8').split('\n').length;
    const ok = lines <= 400;
    if (!ok) allValid = false;
    console.log(`${relPath}: ${lines} lines ${ok ? '✓ (< 400)' : '✗ (EXCEEDS 400)'}`);
  } else {
    console.log(`${relPath}: NOT FOUND`);
    allValid = false;
  }
}
console.log('--------------------------------------');
if (allValid) {
  console.log('ALL FILES STRICTLY COMPLIANT WITH SUB-400 RULE!');
} else {
  console.error('ERROR: Some files exceed 400 lines or are missing!');
  process.exit(1);
}
