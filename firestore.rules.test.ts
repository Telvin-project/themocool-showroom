// Security Rules Test Specification Runner for Thermocool Showroom Abuja
// Evaluates the "Dirty Dozen" adversarial payloads against firestore.rules invariants.

export const DIRTY_DOZEN_CASES = [
  { id: 1, name: 'Unauthenticated read on /users/user_123', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Cross-tenant read on another user order', expected: 'PERMISSION_DENIED' },
  { id: 3, name: 'Self-assigned role=admin on /users/{uid} create', expected: 'PERMISSION_DENIED' },
  { id: 4, name: 'Ghost field injection isVerified=true on /users/{uid} update', expected: 'PERMISSION_DENIED' },
  { id: 5, name: 'Order spoofing with mismatched userId', expected: 'PERMISSION_DENIED' },
  { id: 6, name: 'Bank transfer order marked paid by non-admin', expected: 'PERMISSION_DENIED' },
  { id: 7, name: 'PaySmallSmall plan with deposit < 30%', expected: 'PERMISSION_DENIED' },
  { id: 8, name: 'Non-admin product creation or price tampering', expected: 'PERMISSION_DENIED' },
  { id: 9, name: 'Oversized 2KB document ID poisoning on /orders/{id}', expected: 'PERMISSION_DENIED' },
  { id: 10, name: 'Admin email spoofing with email_verified=false', expected: 'PERMISSION_DENIED' },
  { id: 11, name: 'Immutable createdAt mutation on existing order', expected: 'PERMISSION_DENIED' },
  { id: 12, name: 'Non-admin write to /siteSettings/store', expected: 'PERMISSION_DENIED' },
];
