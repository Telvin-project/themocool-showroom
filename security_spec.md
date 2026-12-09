# Security Specification — Thermocool Showroom Abuja

## 1. Data Invariants
1. **Product Integrity**: Only verified administrators can create, update, or delete products in `/products/{productId}`.
2. **PII & Profile Isolation**: User profiles (`/users/{userId}`), saved addresses (`/users/{userId}/addresses/{addressId}`), and wishlists (`/users/{userId}/wishlist/{productId}`) are readable and writable strictly by the owning user (`request.auth.uid == userId`) or an administrator.
3. **No Self-Assigned Admin Role**: Users creating `/users/{userId}` must set `role == "customer"` and cannot mutate `role` on update.
4. **Order Ownership & Release Lock**: Users can only read/list orders where `resource.data.userId == request.auth.uid`. An order using `paysmallsmall` or `bank_transfer` cannot be marked `paid` or have `deliveryReleaseBlocked = false` by a customer write; only verified admins can release orders or approve manual transfers.
5. **PaySmallSmall 30% Minimum Deposit**: Any PaySmallSmall plan must satisfy `initialDeposit >= totalAmount * 0.30` and `releaseEligible == false` upon creation.
6. **Master Gate on Subcollections**: `/paySmallSmallPlans/{planId}/payments/{paymentId}` validates existence and ownership of the parent `/paySmallSmallPlans/{planId}` document via `get()`.
7. **Temporal Integrity**: `createdAt` is required to equal `request.time` on creation and remain immutable on updates; `updatedAt` must equal `request.time` on updates.

## 2. "Dirty Dozen" Adversarial Payloads
1. Unauthenticated user attempts to read `/users/user_123`. -> PERMISSION_DENIED
2. Authenticated customer attempts to `get` or `list` another customer's order (`userId != request.auth.uid`). -> PERMISSION_DENIED
3. Customer attempts to create `/users/{uid}` with `role: "admin"` (privilege escalation). -> PERMISSION_DENIED
4. Customer attempts to update their `/users/{uid}` profile with `role: "admin"` or ghost field `isVerified: true`. -> PERMISSION_DENIED
5. Customer attempts to create an order with `userId: "victim_uid"`. -> PERMISSION_DENIED
6. Customer attempts to update an order to set `paymentStatus: "paid"` and `deliveryReleaseBlocked: false`. -> PERMISSION_DENIED
7. Customer attempts to create a PaySmallSmall plan with `initialDeposit: 1000` on a `100000` total (< 30%) or `releaseEligible: true`. -> PERMISSION_DENIED
8. Customer attempts to create a product in `/products/fake_1` or edit a product price. -> PERMISSION_DENIED
9. Attacker attempts to inject a 2KB junk document ID into `/orders/{orderId}`. -> PERMISSION_DENIED
10. Attacker attempts to spoof admin email with `email_verified: false`. -> PERMISSION_DENIED
11. Customer attempts to mutate `createdAt` or `userId` on an existing order. -> PERMISSION_DENIED
12. Customer attempts to modify `/siteSettings/store` (e.g., changing bank account or WhatsApp number). -> PERMISSION_DENIED
