I will implement the "Openclaw Agent VPS Installation" promotional offer.

1.  **Update Data (`constants.tsx`)**:
    *   Add a new item to `PRODUCT_LIST`:
        *   **Name**: OpenClaw VPS Setup
        *   **Price**: $99
        *   **Category**: "Special Offers" (This ensures it appears in the dedicated product section).
        *   **Description**: Professional installation + 1 Week Support.
        *   **Icon**: `Terminal`

2.  **Update Homepage (`HomeView.tsx`)**:
    *   Create a new `<section>` above the "Digital Workforce" / "AI Agents" section.
    *   **Design**: A high-impact, brutalist banner (e.g., Red background, White text).
    *   **Content**:
        *   Headline: "LIMITED TIME OFFER"
        *   Subhead: "OpenClaw Agent VPS Installation"
        *   Price: "$99" (Strikethrough of a higher price like $450 to emphasize value).
        *   Feature: "Includes 1 Week Dedicated Support".
        *   Action: "Claim Offer" button (triggers `onAddToCart`).

3.  **Verify Integration**:
    *   The new item will automatically appear in the `CatalogView` under the "Special Offers" category due to the dynamic category rendering.
    *   The homepage will feature the prominent banner.