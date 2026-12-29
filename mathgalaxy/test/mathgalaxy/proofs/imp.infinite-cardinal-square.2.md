# 先按两坐标中的较大者排序
`imp.infinite-cardinal-square` · 推出 · strong 边 · 根 `../`

`thm.wellordering` 良序定理 + `prop.initial-ordinal` 基数的初始序数代表 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-trichotomy` 序数可比 + `prop.finite-set-laws` 有限集的基本性质 + `thm.schroder-bernstein` Schröder–Bernstein 定理 → `lem.infinite-cardinal-square` 无限基数的平方

**给平方排序。** 将 $\kappa\times\kappa$ 中的对 $(\alpha,\beta)$ 按 $(\max\{\alpha,\beta\},\alpha,\beta)$ 的字典序排列。这是全序。任取非空子集，依次最小化三个分量就得到最小元，故这是良序。由 `thm.wellorder-ordinal`，取序同构 $h:\kappa\times\kappa\to\theta$，其中 $\theta$ 是序数。

**估计前段。** 固定 $p=(\alpha,\beta)$，令 $\gamma=\max\{\alpha,\beta\}$，记 $P$ 为排在 $p$ 之前的全体对。$P$ 中各对的两个坐标都不超过 $\gamma$，故 $P\subseteq(\gamma+1)\times(\gamma+1)$。下面说明 $\kappa$ 不能单射进 $P$。

> 续见 proofs/imp.infinite-cardinal-square.3.md
