# 用局部有限性构造分离函数，再对各层的伪距离加权求和
`imp.pcp-nagata-smirnov` · 推出 · strong 边 · 根 `../`

`def.regular-space` 正则空间 + `prop.t3-shrink` T₃ 的邻域收缩判据 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `ax.choice` 选择公理 + `def.sigma-locally-finite` 可数并的局部有限族 + `lem.urysohn` Урысон 引理 + `prop.metric-discrete-base` 度量空间的分层离散基 + `thm.uniform-limit-continuous` 一致收敛保连续 → `thm.nagata-smirnov` 局部有限基度量化定理

**分离闭集。** 给定不交闭集 $A,C$，令 $P_n=V_n(X\setminus C)$、$Q_n=V_n(X\setminus A)$。开集
$$\bigcup_n\left(P_n\setminus\bigcup_{j\le n}\overline{Q_j}\right),
\qquad \bigcup_n\left(Q_n\setminus\bigcup_{j\le n}\overline{P_j}\right)$$
分别包含 $A,C$，并且互不相交，因为指标较大的一项已经避开另一项。故 $X$ 正规。

> 续见 proofs/imp.pcp-nagata-smirnov.4.md
