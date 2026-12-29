# 先逼近有限个分块，再让分块数趋于无穷
`imp.semifinite-part` · 推出 · strong 边 · 根 `../`

`def.semifinite-part` 半有限部分 + `def.semifinite-measure` 半有限测度 + `def.measure` 测度 + `prop.measure-basic` 测度的基本性质 + `def.bound` 界与确界 → `prop.semifinite-part` 半有限部分的基本性质

若 $\mu$ 半有限而 $\mu(E)=\infty$，假设 $s=\mu_0(E)<\infty$。取可测 $F_n\subseteq E$ 满足 $\mu(F_n)\le s$ 且 $\mu(F_n)\to s$。每个有限部分并测度有限，仍至多为 $s$，故由下连续性 $F=\bigcup_nF_n$ 满足 $\mu(F)=s$。余集 $E\setminus F$ 测度无穷，含有正有限测度的可测子集 $G$。于是 $F\cup G$ 的测度有限却大于 $s$，矛盾。
