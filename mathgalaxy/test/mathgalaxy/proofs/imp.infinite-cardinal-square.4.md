# 先按两坐标中的较大者排序
`imp.infinite-cardinal-square` · 推出 · strong 边 · 根 `../`

`thm.wellordering` 良序定理 + `prop.initial-ordinal` 基数的初始序数代表 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-trichotomy` 序数可比 + `prop.finite-set-laws` 有限集的基本性质 + `thm.schroder-bernstein` Schröder–Bernstein 定理 → `lem.infinite-cardinal-square` 无限基数的平方

若 $\gamma$ 无限，则 $\omega\subseteq\gamma$。否则有自然数 $n\notin\gamma$，由序数三歧性得 $\gamma\subseteq n$，于是 $\gamma$ 有限，矛盾。把 $\gamma$ 送到 $0$，把每个自然数 $n$ 送到 $n+1$，其余元素不动，就得到双射 $\gamma+1\to\gamma$。设 $\mu$ 是与 $\gamma$ 等势的初始序数。它是与 $\gamma$ 等势的最小序数，又 $\gamma\in\kappa$，故 $\mu\in\kappa$。$\mu$ 也是无限的，由 $\kappa$ 的最小性，$\mu\times\mu$ 与 $\mu$ 等势。于是 $P$ 能单射进 $\mu$。假如 $\kappa$ 能单射进 $P$，它就能单射进 $\mu$。又 $\mu\subseteq\kappa$，由 Schröder–Bernste

> 续见 proofs/imp.infinite-cardinal-square.5.md
