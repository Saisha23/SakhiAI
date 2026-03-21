# SakhiAI - UI Design Reference

Complete visual design system and component specifications.

## Design Philosophy

**Soft, Accessible, Healthcare-Focused**
- Gentle colors evoke care and trust
- Clear hierarchy for medical urgency
- Mobile-first responsive design
- Inclusive multi-language support

## Color Palette

### Primary Brand Colors
```
Pink:      #E91E63  (Primary CTA, hover states)
Purple:    #9C27B0  (Gradient, secondary accents)
```

### Urgency Indicators
```
Red:       #DC2626  (🔴 Urgent - Immediate attention needed)
Amber:     #F59E0B  (🟡 Moderate - Soon attention needed)
Green:     #10B981  (🟢 Normal - Monitor and preventive)
```

### Neutral Palette
```
White:     #FFFFFF  (Card backgrounds, clean areas)
Light Gray:#F9FAFB  (Subtle backgrounds)
Gray:      #666666  (Body text, secondary content)
Dark Gray: #333333  (Headings, primary text)
```

### Background Gradients
```
Primary:   Linear from #FFF5F7 → #F3E5F5
           (Soft pink to lavender, full page)

Card Hover:#FFF5F7  (Soft pink background)
```

## Typography System

### Font Stack
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
```

### Font Sizes & Weights

| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| App Title | 36px | 700 Bold | Home screen main heading |
| Large Heading | 28px | 700 Bold | Screen titles |
| Card Titles | 16px | 700 Bold | Section headers |
| Body Text | 16px | 400 Regular | Main content |
| Small Text | 14px | 500 Medium | Labels, hints |
| Tiny Text | 12px | 400 Regular | Disclaimers |

### Line Heights
```
Headings:  1.3 (tight)
Body:      1.6 (relaxed) - aids readability
Lists:     1.5 (balanced)
```

## Component Specifications

### Buttons

#### Primary Button
```css
Padding:      18px 32px
Background:   Linear gradient #E91E63 → #9C27B0
Color:        White
Border:       None
Border-Radius: 16px
Font-Size:    18px
Font-Weight:  600
Box-Shadow:   0 4px 16px rgba(233, 30, 99, 0.3)
Hover:        Transform up 2px, shadow increase
Active:       No transform
Disabled:     Opacity 0.5, no hover effect
```

#### Secondary Button
```css
Padding:       14px 16px
Background:    White
Color:         #E91E63
Border:        2px solid #E8B4D4
Border-Radius: 14px
Font-Size:     14px
Font-Weight:   600
Hover:         Bg #FFF5F7, border → #E91E63
Active:        No transform
Cursor:        Pointer
```

#### Language Button (Toggle Style)
```css
Inactive:
  Border:     2px solid #E8B4D4
  Background: White
  Color:      #333
  
Active:
  Border:     Transparent
  Background: Linear gradient #E91E63 → #9C27B0
  Color:      White
```

### Cards

#### Result Card Base
```css
Background:    White
Padding:       24px
Border-Radius: 20px
Box-Shadow:    0 4px 12px rgba(0, 0, 0, 0.08)
Animation:     Slide-up 0.5s ease-out
```

#### Card Variants

**Why This Matters Card**
```css
Background: Linear gradient #FFF5F7 → #F3E5F5
Border-Left: 4px solid #E91E63
```

**Doctor Card**
```css
Background: Linear gradient #FFF5F7 → #FFE5E5
Border-Left: 4px solid #DC2626
```

**Conditions Card**
```css
Background: Linear gradient #F0FDF4 → #DCFCE7
```

**Recommendations Card**
```css
Background: Linear gradient #FFFBEB → #FEF3C7
```

### Badges & Tags

#### Urgency Badge
```css
Padding:       16px 28px
Border-Radius: 20px
Font-Size:     18px
Font-Weight:   700
Text-Transform: Uppercase
Letter-Spacing: 0.5px
Box-Shadow:    0 6px 20px rgba(0, 0, 0, 0.15)
Display:       Inline-flex with icon gap 12px
```

**Color Variants:**
- Urgent: #DC2626 (Red)
- Moderate: #F59E0B (Amber)
- Normal: #10B981 (Green)

#### Condition Tags
```css
Padding:        8px 14px
Background:     White
Border:         2px solid #10B981
Border-Radius:  20px
Font-Size:      13px
Font-Weight:    600
Color:          #10B981
Display:        Inline-block
```

### Input Elements

#### Symptom Checkbox
```css
Display:        Flex, aligned center
Gap:            12px
Padding:        16px
Background:     White
Border:         2px solid #E5E7EB
Border-Radius:  12px
Font-Size:      16px
Hover:          Transform 4px right, shadow
Selected:       Background #FFF5F7, colored border
```

#### Text Area
```css
Width:          100%
Padding:        12px
Border:         2px solid #E5E7EB
Border-Radius:  12px
Font-Size:      16px
Font-Family:    Inherit
Resize:         Vertical allowed
Focus:          Border → #E91E63, outline none
```

## Spacing System

### Consistent Gaps & Margins
```css
xs:  4px   (micro spacing)
sm:  8px   (small)
md:  12px  (medium)
lg:  16px  (standard)
xl:  24px  (large)
2xl: 32px  (extra large)
```

### Common Layouts
```css
Card internal:     gap: 24px
Button groups:     gap: 12px
List items:        gap: 12px
Section padding:   20px
Symptom items:     gap: 12px
```

## Animation System

### Entrance Animations

#### Fade In (General)
```css
Duration:  0.3s
Easing:    ease-in
Property:  opacity 0 → 1
Transform: translateY(10px) → 0
```

#### Slide Down (Urgency Badge)
```css
Duration:  0.5s
Easing:    ease-out
From:      opacity 0, translateY(-10px)
To:        opacity 1, translateY(0)
```

#### Slide Up (Result Cards - Staggered)
```css
Duration:       0.5s
Easing:         ease-out
Stagger Delay:  100ms between cards
From:           opacity 0, translateY(10px)
To:             opacity 1, translateY(0)
Card 1 Delay:   100ms
Card 2 Delay:   200ms
Card 3 Delay:   300ms
Card 4 Delay:   400ms
Card 5 Delay:   500ms
```

#### Gentle Pulse (Flower Icon)
```css
Duration:  2s
Easing:    ease-in-out
Scale:     1 → 1.05 → 1
Loop:      Infinite
```

### Interactive Animations

#### Button Hover
```css
Duration:  0.2s
Easing:    ease
Transform: translateY(-2px) on primary
Shadow:    Increase depth
```

#### Button Active
```css
Duration:  0.1s
Transform: No transform (stays in place)
Feedback:  Immediate click response
```

#### Spinner (Loading)
```css
Animation:     spin
Duration:      1s
Easing:        linear
Rotation:      0deg → 360deg
Loop:          Infinite
Border Color:  rgba(233, 30, 99, 0.2)
Border Top:    #E91E63
```

## Responsive Design

### Breakpoints

| Device | Width | Behavior |
|--------|-------|----------|
| Mobile | ≤480px | Full viewport, optimized spacing |
| Tablet | 481-768px | Slightly larger fonts, padding |
| Desktop | >768px | Similar to tablet (max-width: 480px for app) |

### Mobile Optimizations
```css
Font sizes:    Remain readable at 14-16px
Padding:       16px on mobile vs 20px on desktop
Button height: Minimum 44px (touch target)
Card radius:   Consistent 16-20px
Touch spacing: 12px gaps for finger targets
```

## Accessibility Features

### Color Contrast
```
Text on White:      #333 (exceeds WCAG AA)
Text on Gradient:   Carefully tested for readability
Buttons on Gradient: White (exceeds WCAG AAA)
Icons + Text:       Never color-only indicators
```

### Interactive States
```css
.btn:hover    { visual feedback via shadow + color }
.btn:active   { pressed state }
.btn:focus    { accessible for keyboard users }
.btn:disabled { 0.5 opacity + no interaction }
```

### Semantic Elements
```html
<button>       (all interactive elements)
<label>        (form labels)
<section>      (content sections)
<ul> + <li>    (lists)
<h1>-<h6>     (headings hierarchy)
```

## Example Component: Result Screen

### Layout Structure
```
┌─────────────────────────────┐
│   ┌───────────────────────┐ │
│   │  🔴 URGENT CARE       │ │  ← Urgency Badge (animated)
│   └───────────────────────┘ │
│                             │
│   ┌───────────────────────┐ │
│   │    Risk Score: 7      │ │  ← Score Display (gradient text)
│   └───────────────────────┘ │
│                             │
│  ┌─────────────────────────┐ │
│  │ Summary                 │ │  ← Card 1 (staggered)
│  │ Description of          │ │
│  │ the analysis            │ │
│  └─────────────────────────┘ │
│                             │
│  ┌─────────────────────────┐ │
│  │ Why This Matters        │ │  ← Card 2 (staggered)
│  │ [Pink gradient bg]      │ │
│  │ Detailed explanation    │ │
│  └─────────────────────────┘ │
│                             │
│  ┌─────────────────────────┐ │
│  │ Possible Conditions     │ │  ← Card 3 (staggered)
│  │ 🏷️ Condition1  🏷️ C2   │ │
│  └─────────────────────────┘ │
│                             │
│  ┌─────────────────────────┐ │
│  │ Recommendations         │ │  ← Card 4 (staggered)
│  │ ✓ Recommendation 1      │ │
│  │ ✓ Recommendation 2      │ │
│  └─────────────────────────┘ │
│                             │
│  ┌─────────────────────────┐ │
│  │ When to See Doctor      │ │  ← Card 5 (staggered)
│  │ [Red gradient bg]       │ │
│  │ Doctor guidance text    │ │
│  └─────────────────────────┘ │
│                             │
│ ┌──────────────┬────────────┐ │
│ │ 📥 Save      │ 🏥 Find    │ │  ← Action Buttons
│ │   Report     │    Clinic  │ │
│ └──────────────┴────────────┘ │
│                             │
│  ┌──────────────────────────┐ │
│  │  Start Over              │ │  ← Primary Button
│  └──────────────────────────┘ │
│                             │
└─────────────────────────────┘
```

## Loading States

### Spinner Design
```css
Size:          60px × 60px
Border:        4px solid
Border Color:  rgba(233, 30, 99, 0.2)
Border-Top:    4px solid #E91E63
Border-Radius: 50%
Animation:     1s linear infinite rotation
```

### Loading Container
```css
Display:       Flex column
Align-Items:   Center
Justify:       Center
Min-Height:    60vh
Gap:           20px
Text:          "Analyzing your symptoms..."
```

## Error States

### Error Container
```css
Display:       Flex column
Align-Items:   Center
Justify:       Center
Text-Align:    Center
Icon Size:     48px emoji (⚠️)
Title Color:   #DC2626 (red)
Message:       Gray text, max-width 280px
Button:        Primary button with retry action
```

## Print Styles (Potential Future)

```css
@media print {
  .action-buttons { display: none; }
  .app { background: white; }
  .urgency-badge { border: 1px solid black; }
}
```

## Performance Considerations

### CSS Optimization
- GPU-accelerated animations (transform, opacity)
- Staggered animations prevent paint thrashing
- Shadow uses box-shadow (efficient)
- No background-attachment: fixed on mobile

### Image Optimization
- Icons: Unicode emoji (no image loading)
- Gradients: CSS-based (no image files)
- Shadows: CSS only (no graphics)

## Theming Strategy

### Current Theme: Pink + Lavender
- Medical/healthcare association
- Warm, inviting, trustworthy
- Good contrast for readability
- Works well across urgency colors

### Future Theme Support
Could easily add light/dark mode by:
1. Adding CSS variables for colors
2. Toggling `data-theme` attribute
3. Media query for `prefers-color-scheme`

## QA Checklist for UI

- [ ] All text readable at 14px+
- [ ] All buttons >= 44px height (touch targets)
- [ ] Color contrast passes WCAG AA (4.5:1 minimum)
- [ ] Animations smooth at 60fps
- [ ] No layout shift on state changes
- [ ] Responsive at mobile sizes
- [ ] Works without JavaScript (links, buttons)
- [ ] Keyboard navigation works
- [ ] All interactive elements focusable
- [ ] Emojis render consistently

---

**Design System Version**: 1.0  
**Last Updated**: 2024  
**Status**: Production Ready ✅
