# 网格上的 Cauchy 表示、围道积分的分割和逼近，再沿路径搬运极点
`imp.runge` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.geometric-series` 几何级数 → `thm.runge` Runge 逼近定理

**无界分支与多项式。** 在无界分支中取 $b$ 使 $|b|>\sup_K|z|$，则 $\frac1{z-b}=-\sum_{k\ge0}\frac{z^k}{b^{k+1}}$ 在 $K$ 上一致收敛，截断为多项式。若 $\mathbb{C}\setminus K$ 连通，所有极点都在这个唯一的分支里，故 $f$ 可被多项式一致逼近。一般情形保留有理函数，其极点可在每个分支里预先指定一点。（是否真需要有理函数取决于 $f$：例如 $K$ 为单位圆周、$f(z)=z$ 本身是多项式。）

> 续见 proofs/imp.runge.12.md
