# 在等势的序数中取最小者
`imp.initial-ordinal` · 推出 · strong 边 · 根 `../`

`def.cardinal` 基数 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-trichotomy` 序数可比 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `prop.nat-well-order` 自然数的良序性 + `prop.finite-set-laws` 有限集的基本性质 + `thm.schroder-bernstein` Schröder–Bernstein 定理 → `prop.initial-ordinal` 基数的初始序数代表

**第 3 条。** 由第 2 条，$A$ 与 $B$ 等势当且仅当 $\kappa_A=\kappa_B$。若 $\kappa_A\in\kappa_B$，则 $\kappa_A\subseteq\kappa_B$，包含映射给出 $\#A\le\#B$，又两者不等势，故 $\#A<\#B$。反过来设 $\#A\le\#B$。假如 $\kappa_B\in\kappa_A$，由刚才的结论有 $\#B\le\#A$，Schröder–Bernstein 定理给出 $\#A=\#B$，于是 $\kappa_A=\kappa_B$，矛盾。由三歧性，$\kappa_A\in\kappa_B$ 或 $\kappa_A=\kappa_B$。若还有 $\#A\ne\#B$，后一种情形不出现，故 $\kappa_A\in\kappa_B$。∎
