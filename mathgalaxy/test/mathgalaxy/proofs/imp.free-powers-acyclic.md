# 将离散空间与 Stonean 空间的积写成余积
`imp.free-powers-acyclic` · 推出 · strong 边 · 根 `../`

`prop.cohomology-of-coproduct` 上同调与不交并 + `prop.stonean-cond-acyclic` Stonean 上凝聚阿贝尔群零调 + `prop.condensed-criterion` 凝聚态集的刻画 → `prop.condab-discrete-acyclic` 离散空间上零调

对离散空间 $E$，$\underline{E\times S}$ 是 $E$ 份 $\underline S$ 的余积。事实上，从测试空间 $T$ 到 $E\times S$ 的映射在第一坐标上像有限，给出 $T$ 的有限闭开分解。给定各分支 $\underline S\to Y$，在每个闭开块上用第二坐标拉回相应分支的截面，再由有限不交并的层条件唯一拼成 $Y(T)$ 的元素。这对 $T$ 的拉回自然，且唯一，故有余积泛性质。
上同调把余积送到积，于是对 $n>0$ 有 $H^n_{\mathrm{cond}}(E\times S,M)=\prod_{e\in E}H^n_{\mathrm{cond}}(S,M)=0$，因为 $S$ 为 Stonean。取 $S$ 为单点即得离散空间情形。
