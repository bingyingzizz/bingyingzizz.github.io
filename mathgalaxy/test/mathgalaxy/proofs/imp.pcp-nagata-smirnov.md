# 用局部有限性构造分离函数，再对各层的伪距离加权求和
`imp.pcp-nagata-smirnov` · 推出 · strong 边 · 根 `../`

`def.regular-space` 正则空间 + `prop.t3-shrink` T₃ 的邻域收缩判据 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `ax.choice` 选择公理 + `def.sigma-locally-finite` 可数并的局部有限族 + `lem.urysohn` Урысон 引理 + `prop.metric-discrete-base` 度量空间的分层离散基 + `thm.uniform-limit-continuous` 一致收敛保连续 → `thm.nagata-smirnov` 局部有限基度量化定理

**从基得到闭集逼近。** 写 $\mathcal B=\bigcup_{n\ge1}\mathcal B_n$，每层局部有限。对任一开集 $U$，令
$$V_n(U)=\bigcup\{B\in\mathcal B_n:\overline B\subseteq U\}.$$
给定 $x\in U$，正则性给出开集 $W$ 满足 $x\in W\subseteq\overline W\subseteq U$。取基元 $x\in B\subseteq W$，可见各 $V_n(U)$ 覆盖 $U$。又因每一层局部有限，取并可以和取闭包交换。事实上，一个点附近只会遇到有限多个成员，若该点不在这些成员的闭包中，就能再缩

> 续见 proofs/imp.pcp-nagata-smirnov.2.md
