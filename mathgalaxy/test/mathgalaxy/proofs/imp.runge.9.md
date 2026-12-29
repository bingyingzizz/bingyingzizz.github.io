# 网格上的 Cauchy 表示、围道积分的分割和逼近，再沿路径搬运极点
`imp.runge` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.geometric-series` 几何级数 → `thm.runge` Runge 逼近定理

设 $a$ 与目标点 $t$ 在 $\mathbb{C}\setminus K$ 的同一连通分支内。分支是开集，因为其中每一点的小开圆盘仍在补集内，且由连通性属于该分支。分支中从 $a$ 出发可沿折线到达的点集和它的相对补集同样都是开集，故由连通性可取连接 $a$、$t$ 的折线 $\gamma$，$\delta=\operatorname{dist}(\gamma,K)>0$，在 $\gamma$ 上取 $a=b_0,b_1,\ldots,b_N=t$ 使 $|b_i-b_{i+1}|<\delta\le\operatorname{dist}(b_{i+1},K)$。逐步用断言

> 续见 proofs/imp.runge.10.md
