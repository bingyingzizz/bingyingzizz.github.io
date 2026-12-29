# 用局部有限性构造分离函数，再对各层的伪距离加权求和
`imp.pcp-nagata-smirnov` · 推出 · strong 边 · 根 `../`

`def.regular-space` 正则空间 + `prop.t3-shrink` T₃ 的邻域收缩判据 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `ax.choice` 选择公理 + `def.sigma-locally-finite` 可数并的局部有限族 + `lem.urysohn` Урысон 引理 + `prop.metric-discrete-base` 度量空间的分层离散基 + `thm.uniform-limit-continuous` 一致收敛保连续 → `thm.nagata-smirnov` 局部有限基度量化定理

若 $x\in U$ 且 $U$ 开，取 $B\in\mathcal B_n$ 使 $x\in B\subseteq U$，再取 $m$ 使 $x\in V_m(B)$。对 $y\notin U$ 有 $d(x,y)\ge2^{-n-m}$。取 $U=X\setminus\{y\}$ 即知异点距离为正。该估计给出以 $x$ 为中心、半径 $2^{-n-m}$ 的开球包含于 $U$，故原拓扑的每个开集对 $d$ 都开；反过来，固定 $x$ 时 $d(x,-)$ 连续，每个 $d$ 开球在原拓扑中都开。两种拓扑互含，故相等。

> 续见 proofs/imp.pcp-nagata-smirnov.7.md
