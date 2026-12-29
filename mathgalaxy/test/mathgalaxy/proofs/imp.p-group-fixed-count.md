# 按轨道大小模素数计数
`imp.p-group-fixed-count` · 推出 · strong 边 · 根 `../`

`prop.action-partition` 轨道构成划分 + `thm.orbit-stabilizer` 轨道–稳定子定理 → `lem.p-group-fixed-count` 有限 p 群作用的不动点同余

由轨道划分，$|X|$ 是各轨道大小之和。由轨道–稳定子定理，$|Px|\cdot |P_x|=|P|$，故每个轨道大小都是 $p$ 的幂。大小为一的轨道恰好对应全群的不动点，其余轨道大小都被 $p$ 整除。模 $p$ 求和即得同余式。

> 设有限 $p$-群 $P$ 作用在有限集 $X$ 上。记 $X^P=\{x\in X:\forall g\in P,\ gx=x\}$。则
$$|X|\equiv |X^P|\pmod p.$$
特别地，若 $p\nmid |X|$，就存在被全群固定的点。
