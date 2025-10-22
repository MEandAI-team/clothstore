# Emerald Wear eCommerce Design Guidelines

## Design Approach
**Reference-Based Approach** drawing inspiration from modern fashion eCommerce leaders (Everlane, Shopify stores, Reformation) with emphasis on visual storytelling, product photography, and clean minimalism. The design balances aspirational fashion aesthetic with functional eCommerce clarity.

## Core Design Elements

### A. Color Palette

**Light Mode (Primary):**
- Background: 0 0% 99% (off-white)
- Secondary Background: 35 25% 95% (soft beige)
- Primary Brand: 160 45% 35% (emerald green)
- Text Primary: 0 0% 15% (charcoal)
- Text Secondary: 0 0% 45% (gray)
- Accent: 160 45% 28% (darker emerald for CTAs)
- Border: 0 0% 88% (light gray)
- Success: 142 71% 45% (confirmation states)

**Dark Mode (Admin Dashboard):**
- Background: 0 0% 10%
- Surface: 0 0% 15%
- Primary: 160 45% 45% (brighter emerald)
- Text: 0 0% 95%

### B. Typography

**Font Stack:** Poppins (Google Fonts)
- Headlines (H1): 48px / 600 weight / -0.02em tracking
- Section Titles (H2): 36px / 600 weight
- Subsections (H3): 24px / 500 weight
- Product Titles: 18px / 500 weight
- Body Text: 16px / 400 weight / 1.6 line-height
- Small Text: 14px / 400 weight
- Button Text: 15px / 500 weight / uppercase / 0.05em tracking

### C. Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 to p-8
- Section spacing: py-12 to py-24
- Container max-width: max-w-7xl with px-4 horizontal padding
- Product grid gaps: gap-6 on mobile, gap-8 on desktop

**Grid System:**
- Products: grid-cols-2 (mobile) → grid-cols-3 (tablet) → grid-cols-4 (desktop)
- Categories: grid-cols-1 → grid-cols-2 → grid-cols-3
- Content sections: Use asymmetric 2-column layouts (60/40 splits)

### D. Component Library

**Navigation:**
- Sticky header with backdrop blur (bg-white/90)
- Logo left, centered nav links, cart/account icons right
- Mobile: Slide-in drawer navigation
- Search bar: Expandable on click, full-width on mobile

**Product Cards:**
- Aspect ratio 3:4 for product images
- White background with subtle shadow on hover (shadow-lg)
- Product name, price below image
- Quick view button on hover (desktop only)
- "New" or "Sale" badges positioned top-left

**Hero Section:**
- Full-width image (h-[600px] on desktop, h-[500px] on mobile)
- Centered overlay with headline + CTA
- Subtle gradient overlay (from transparent to black/20)
- Primary CTA with blurred background for contrast

**Buttons:**
- Primary: Emerald background, white text, rounded-md, px-8 py-3
- Secondary: Outline with emerald border, emerald text
- On images: Use variant="outline" with blurred backgrounds
- Hover: Subtle scale (scale-105) and brightness shift

**Forms:**
- Input fields: border-2, rounded-lg, p-4, focus ring in emerald
- Labels: text-sm, font-medium, mb-2
- Error states: Red border with icon and message below
- Consistent padding and spacing (space-y-4)

**Cart & Checkout:**
- Slide-over cart drawer from right
- Product thumbnails (80px square)
- Quantity selector with +/- buttons
- Sticky checkout summary on scroll
- Progress indicator for checkout steps

**Admin Dashboard:**
- Dark sidebar navigation
- Data tables with alternating row backgrounds
- Status badges (color-coded: green=shipped, yellow=processing, gray=pending)
- Card-based metric displays with icons
- Modal overlays for add/edit product forms

### E. Images

**Hero Images:**
- Large hero image on homepage (lifestyle shot of models wearing Emerald Wear)
- Collection page headers with category-specific imagery
- About Us page: Brand story imagery, team photos

**Product Images:**
- High-resolution product photography on white background
- Multiple angles per product (front, back, detail shots)
- Model shots for lifestyle context
- Hover to show alternate view

**Placement Strategy:**
- Homepage: Full-width hero, featured collection banners (2-column), category tiles (3-column)
- Product pages: Large image gallery with thumbnails
- About page: Split layout with imagery and text
- Contact page: Optional map integration or brand visual

## Page-Specific Design

**Homepage:**
- Hero with seasonal campaign image + headline + shop CTA
- Featured collections grid (3 large tiles)
- New arrivals carousel (6-8 products)
- Category showcase (Men/Women/Kids) with imagery
- Newsletter signup section with minimal form
- Instagram feed integration (6-photo grid)

**Shop Page:**
- Fixed sidebar filters (desktop) / drawer (mobile)
- Breadcrumb navigation
- Sort dropdown (top-right)
- Product count and active filters display
- Pagination or infinite scroll

**Product Detail:**
- Left: Image gallery with main image + 4-5 thumbnails
- Right: Product info, price, size selector (radio buttons), quantity, dual CTAs
- Below: Tabs for Description, Fabric Details, Size Guide, Reviews
- Related products carousel at bottom

**Cart Page:**
- Full page layout (not drawer) for desktop
- Left: Cart items list (70% width)
- Right: Order summary sticky sidebar (30% width)
- Continue shopping link, clear cart option

**Admin Dashboard:**
- Dark theme with data visualization
- Card-based metrics (total sales, orders, inventory alerts)
- Recent orders table with inline status updates
- Product management with image upload preview
- Export to CSV functionality

## Interaction Design

- Minimal animations: fade-in on scroll, subtle scale on hover
- Loading states: Skeleton screens for product grids
- Success feedback: Toast notifications (top-right)
- Image zoom on product detail hover
- Smooth transitions (transition-all duration-200)
- No distracting or excessive motion

## Responsive Behavior

- Mobile-first approach
- Hamburger menu on mobile (<768px)
- Stack all columns on mobile
- Touch-optimized buttons (min 44px height)
- Simplified filters on mobile (bottom drawer)
- Cart drawer on all screen sizes for quick view