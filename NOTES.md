# NOTES.md – Comparison with shadcn/ui

## Gaps jo meri implementation mein miss hue

### 1. Portal Rendering
shadcn Dialog content ko `document.body` pe **Portal** ke through render karta hai.  
Isse z-index, overflow, aur stacking context ki problems solve ho jati hain.  
Meri version normal DOM tree mein rehti hai, isliye kabhi-kabhi parent ke `overflow: hidden` se problem aa sakti hai.

### 2. Better Focus Management
shadcn (Radix UI) automatically:
- Focus trap karta hai
- Modal band hone pe focus wapas trigger button pe restore karta hai
- Nested modals aur complex cases handle karta hai

Meri version mein basic focus trap hai, lekin edge cases (jaise nested dialogs) handle nahi hote.

### 3. Animation & Transition Support
shadcn mein open/close animations built-in hain (`data-state="open" | "closed"` attributes).  
Meri version mein koi animation nahi hai.

### 4. Composition Pattern
shadcn `Dialog`, `DialogTrigger`, `DialogContent`, `DialogTitle`, `DialogDescription`, `DialogClose` jaise alag-alag components deta hai.  
Ye automatically sahi ARIA attributes (`aria-labelledby`, `aria-describedby`) set karte hain.  
Meri version mein sab kuch ek hi component mein hai.

### 5. Accessibility Extras
shadcn extra cheezein handle karta hai jaise:
- Scroll locking (background scroll band karna)
- Proper `aria-describedby` support
- Better screen reader announcements

## Jo cheezein maine sahi ki
- Correct ARIA roles (`dialog`, `tablist`, `tab`, `tabpanel`)
- Keyboard support (Escape, Arrow keys, Tab)
- `aria-expanded`, `aria-selected`, `aria-controls`
- Modal pe focus trap aur close pe focus return
- TypeScript interfaces (bina `any` ke)