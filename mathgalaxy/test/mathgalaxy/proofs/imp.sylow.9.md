# 用全群的轨道计数，再用子群的不动点求同余
`imp.sylow` · 推出 · strong 边 · 根 `../`

`prop.sylow-containment` Sylow 子群的包含性与共轭性 + `prop.normalizer-maximal` 正规化子的最大性 + `thm.orbit-stabilizer` 轨道–稳定子定理 + `thm.lagrange` Lagrange 定理 + `lem.p-group-fixed-count` 有限 p 群作用的不动点同余 → `thm.sylow` Sylow 定理

中正规，只能有 $P=S$。全体不动点因此只有一个，不动点同余给出 $n_p\equiv1\pmod p$。

> 设有限群 $G$ 的阶为 $p^a m$，其中 $p$ 为素数，$a$ 为非负整数，$m$ 为正整数，$p\nmid m$。对任一 Sylow $p$-子群 $P$，记 $n_p=|\operatorname{Syl}_p(G)|$，则
$$n_p=[G:N_G(P)],\qquad n_p\mid m,\qquad n_p\equiv1\pmod p.$$
特别地，$P$ 正规当且仅当 $n_p=1$。

两次共轭作用使用同一个集合。全群 $G$ 的作用用来数轨道中的点；换成 $P$ 的作用后，关键是找出唯一的不动点，再用 `lem.p-group-fixed-count` 确定总数模 $p$ 的余数。这里无须预先知道 $p$ 是否整除 Sylow 子群的个数。
