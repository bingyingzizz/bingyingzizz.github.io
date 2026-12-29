# 像闭包含零邻域与完备不变距离的逐次逼近
`imp.fa-fspace-openmap` · 推出 · strong 边 · 根 `../`

`def.f-space` F 空间与 Fréchet 空间 + `def.topological-vector-space` 拓扑向量空间 + `def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `def.closed-set` 闭集与闭包 + `def.metric-space` 距离空间 + `def.complete` 完备 + `def.dependent-choice` 依赖选择原理 + `thm.geometric-series` 几何级数 + `prop.baire-characterizations` Baire 空间的等价刻画 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `thm.open-mapping-f-space` F 空间开映射定理

固定 $y_1\in W_1$，若 $y_n\in\overline{T(V_n)}$ 已定义，则开集 $y_n-W_{n+1}$ 含 $y_n$，故与 $T(V_n)$ 相交。取 $x_n\in V_n$ 满足 $y_{n+1}:=y_n-Tx_n\in W_{n+1}$。由依赖选择原理得整个序列。
$d(x_n,0)<r2^{-n-1},\qquad y_{n+1}\in\overline{T(V_{n+1})}.$
令 $s_m=\sum_{n=1}^m x_n$；平移不变性及几何级数尾估计给 

> 续见 proofs/imp.fa-fspace-openmap.5.md
