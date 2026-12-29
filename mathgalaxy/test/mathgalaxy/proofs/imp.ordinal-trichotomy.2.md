# 取两序数的交，再对序数集合取最小元
`imp.ordinal-trichotomy` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `lem.ordinal-elements` 序数的元素与传递子集 + `prop.family-intersection` 非空族的交集存在 → `thm.ordinal-trichotomy` 序数可比

若 $\gamma = \alpha$，则 $\alpha$ 是 $\beta$ 的传递子集，再由同一引理得 $\alpha = \beta$ 或 $\alpha \in \beta$。若 $\gamma = \beta$，同理得 $\beta = \alpha$ 或 $\beta \in \alpha$。所以 $\alpha \in \beta$、$\alpha = \beta$、$\beta \in \alpha$ 至少有一个成立。

**② 包含与次序。** 若 $\alpha\subseteq\beta$，由上面引用的引理得 $\alpha\le\beta$。反过来，$\alpha\in\beta$ 时由 $\beta$ 传递得 $\alpha\subseteq\beta$，$\alpha=\beta$ 时包含显然成立。

> 续见 proofs/imp.ordinal-trichotomy.3.md
