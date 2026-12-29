# 网格上的 Cauchy 表示、围道积分的分割和逼近，再沿路径搬运极点
`imp.runge` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.geometric-series` 几何级数 → `thm.runge` Runge 逼近定理

**引理 A（Cauchy 表示）。** 若 $K$ 为空，任一多项式都满足逼近要求。否则设 $K$ 紧，$V\supset K$ 开，$f$ 在 $V$ 上全纯。若 $V\ne\mathbb C$，紧性给出 $\operatorname{dist}(K,\mathbb{C}\setminus V)>0$，取边长 $h$ 的方格网使 $h\sqrt2$ 小于此距离；若 $V=\mathbb C$，任取 $h>0$。令 $S$ 为与 $K$ 相交的全部闭方格之并。则 $S\subset V$，并且 $K\subset\operatorname{int}S$：$K$ 的点所在的每个方格（含网格线上的点所

> 续见 proofs/imp.runge.2.md
