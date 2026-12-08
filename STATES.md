# States Gallery — Screenshot Checklist

Capture screenshots from the running mini-shop and add them below.

## Product grid states

- [ ] First loading state — skeleton cards
- [ ] Success state — products visible
- [ ] Refreshing state — old products remain visible with subtle update indicator
- [ ] Empty state — search that returns no products
- [ ] Error state — failed request with retry action
- [ ] Stale-with-error — previous products remain visible after a failed refresh

## Other states

- [ ] Product details skeleton
- [ ] Product details success
- [ ] First-use empty cart
- [ ] No-results empty state
- [ ] Completed empty state
- [ ] Offline banner (DevTools → Network → Offline)
- [ ] Reviews widget Error Boundary fallback
- [ ] App-level Error Boundary fallback (optional test)

## Test ideas

1. Open the page with a normal internet connection.
2. Search for a word that does not exist, such as `zzzz-no-product`.
3. Clear the search to return to products.
4. Use the refresh button while products are visible.
5. In DevTools Network, switch to Offline and refresh.
6. Turn the connection back on and retry.
7. Tick **Test widget crash** in Customer reviews. The shop should remain visible.
8. Use a screen reader or browser accessibility tree to check status announcements.

Add screenshots under this file's headings when completing the classwork.
