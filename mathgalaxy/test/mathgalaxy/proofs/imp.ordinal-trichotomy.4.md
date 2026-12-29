# 取两序数的交，再对序数集合取最小元
`imp.ordinal-trichotomy` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `lem.ordinal-elements` 序数的元素与传递子集 + `prop.family-intersection` 非空族的交集存在 → `thm.ordinal-trichotomy` 序数可比

**④ 序数集合上的良序。** 由 ③ 得非自反性。若 $\alpha\in\beta\in\gamma$ 且三者是序数，则由 $\gamma$ 的传递性有 $\alpha\in\gamma$。结合三歧性，只需证明非空子集有最小元。设 $S$ 是非空序数集合，取 $\alpha \in S$。若 $\alpha \cap S = \emptyset$：对任一 $\beta \in S$，由 ①③ 或 $\alpha \in \beta$ 或 $\alpha = \beta$ 或 $\beta \in \alpha$，而 $\beta \in \alpha$ 会使 $\beta \in \alpha \cap S$，故 $\alpha$ 是 $S$ 的最小元。若 $\alpha \cap S \ne \emptyset$，它是 $\alpha$ 的非空子集，有 $\in$-最小元 $m$。对 $\beta \in S$：若 $\beta \in m$，则 $\beta \in \alpha$（传递）且 $\beta \in S$，

> 续见 proofs/imp.ordinal-trichotomy.5.md
