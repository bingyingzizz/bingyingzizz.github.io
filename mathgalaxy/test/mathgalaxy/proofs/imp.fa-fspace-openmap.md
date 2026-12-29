# 像闭包含零邻域与完备不变距离的逐次逼近
`imp.fa-fspace-openmap` · 推出 · strong 边 · 根 `../`

`def.f-space` F 空间与 Fréchet 空间 + `def.topological-vector-space` 拓扑向量空间 + `def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `def.closed-set` 闭集与闭包 + `def.metric-space` 距离空间 + `def.complete` 完备 + `def.dependent-choice` 依赖选择原理 + `thm.geometric-series` 几何级数 + `prop.baire-characterizations` Baire 空间的等价刻画 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `thm.open-mapping-f-space` F 空间开映射定理

取任意零邻域 $U\subseteq X$，选 $r>0$ 使 $B_d(0,r)\subseteq U$，令
$V_n=B_d(0,r2^{-n-1})\qquad(n\ge1).$
由数乘连续，对任意 $x\in X$ 有 $x/k\to0$，故 $X=\bigcup_{k\ge1}kV_{n+1}$。因为 $T(X)$ 在 $Y$ 中为第二纲，至少一个 $kT(V_{n+1})$ 的闭包有非空内部；非零倍乘是同胚，故 $\overline{T(V_{n+1})}$ 有非空开子集 $O_n$

> 续见 proofs/imp.fa-fspace-openmap.2.md
