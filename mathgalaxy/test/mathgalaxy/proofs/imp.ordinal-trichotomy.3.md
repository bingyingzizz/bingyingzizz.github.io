# 取两序数的交，再对序数集合取最小元
`imp.ordinal-trichotomy` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `lem.ordinal-elements` 序数的元素与传递子集 + `prop.family-intersection` 非空族的交集存在 → `thm.ordinal-trichotomy` 序数可比

**③ 三者不相容。** 若 $\alpha \in \beta$ 且 $\beta \in \alpha$，则 $\alpha$ 传递给出 $\beta \subseteq \alpha$，于是 $\alpha \in \beta \subseteq \alpha$，$\alpha \in \alpha$，与 $\in$ 在 $\alpha$ 上的严格序矛盾。又 $\alpha \in \beta$ 与 $\alpha = \beta$ 同样给出 $\alpha \in \alpha$，不相容。

> 续见 proofs/imp.ordinal-trichotomy.4.md
