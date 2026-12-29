# 先将离散情形化到有限生成子群，再用紧商检验满性
`imp.pontryagin-compact-discrete-bidual` · 推出 · strong 边 · 根 `../`

按 `lem.pontryagin-dual-topology`，在一点求值连续，所以 $\eta_A(a)$ 确是对偶群上的特征标。

**离散群 $D$。** 由 `prop.character-cogenerator`，到 $\mathbb Q/\mathbb Z$ 的同态分离点。嵌入圆群后仍分离点，故 $\eta_D$ 单射。任取连续特征标 $\psi:\widehat D\to\mathbb T$。取不含非平凡子群的单位小弧 $U$。逐点收敛拓扑中，$\psi^{-1}(U)$ 包含一个只限制有限多个坐标的单位邻域。令 $F$ 为这些坐标在 $D$ 中生成的子群。所有在 $F$ 上恒为 $1$ 的特征标组成的子群落入这个邻域，故其在 $\psi$ 下的像只能是平凡群。

> 续见 proofs/imp.pontryagin-compact-discrete-bidual.4.md
