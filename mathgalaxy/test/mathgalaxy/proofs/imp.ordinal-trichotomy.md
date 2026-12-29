# 取两序数的交，再对序数集合取最小元
`imp.ordinal-trichotomy` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `lem.ordinal-elements` 序数的元素与传递子集 + `prop.family-intersection` 非空族的交集存在 → `thm.ordinal-trichotomy` 序数可比

设 $\alpha, \beta$ 是序数。

**① 可比性。** 由 `prop.family-intersection` 取两序数的交 $\gamma := \alpha \cap \beta$。它传递，因为若 $x \in y \in \gamma$，则由 $\alpha$ 与 $\beta$ 都传递，$x$ 同时属于两者。所以 $\gamma$ 既是 $\alpha$ 的传递子集，又是 $\beta$ 的传递子集。若 $\gamma \ne \alpha$ 且 $\gamma \ne \beta$，则由 `lem.ordinal-elements` 得 $\gamma \in \alpha$ 且 $\gamma \in \beta$，即 $\gamma \in \alpha \cap \beta = \gamma$。但 $\gamma \in \alpha$，而 $\in$ 在 $\alpha$ 上是严格序，$\gamma \in \gamma$ 不可能。故 $\gamma = \alpha$ 或 $\gamma = \beta$。

> 续见 proofs/imp.ordinal-trichotomy.2.md
