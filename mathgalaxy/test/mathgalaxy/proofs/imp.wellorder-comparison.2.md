# 取第一个分歧点，再比较序型
`imp.wellorder-comparison` · 推出 · strong 边 · 根 `../`

`def.wellorder` 良序集 + `def.order-iso` 序同构 + `lem.wellorder-initial-segment` 良序的初始段引理 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-trichotomy` 序数可比 + `lem.ordinal-elements` 序数的元素与传递子集 → `thm.wellorder-comparison` 良序集的比较

**第 2 条。** 由 `thm.wellorder-ordinal`，取序数 $\alpha,\beta$ 及序同构 $\varphi:V\to\alpha$、$\psi:W\to\beta$。

先求 $W$ 的真初始段的序型。由 `lem.wellorder-initial-segment`，这些真初始段恰是各个 $W_{<w}$。$\psi$ 把 $W_{<w}$ 映满 $\beta$ 中排在 $\psi(w)$ 之前的元素，由 `lem.ordinal-elements`，这些元素恰组成序数 $\psi(w)$。所以 $W_{<w}$ 的序型是 $\psi(w)$。$\psi$ 是到 $\beta$ 的双射，因此 $\beta$ 的每个元素恰是一个真初始段 $W_{<w}$ 的序型。

> 续见 proofs/imp.wellorder-comparison.3.md
