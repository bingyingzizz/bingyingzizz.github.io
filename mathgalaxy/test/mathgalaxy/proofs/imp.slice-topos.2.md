# 以截面纤维构造切片等价
`imp.slice-topos` · 推出 · strong 边 · 根 `../`

`def.slice-category` 切片范畴 + `def.induced-topology` 诱导拓扑 + `prop.slice-covering-sieve` 切片里的覆盖筛 + `prop.cocontinuous-covering-lifting` 余连续函子的覆盖提升判据 + `thm.sheafification` 层化 → `prop.slice-topos` 切片拓扑斯

对切片层 $B$，令 $P_B(U)=\coprod_{s\in T(U)}B(U,s)$，限制同时限制两个分量。投影给出 $aP_B\to aT$。反之，对层态射 $p:F\to aT$，取 $B_p(U,s)=\{b\in F(U):p(b)=\eta(s)\}$，这是层，因为匹配族在 $F$ 中唯一粘合且等式可由 $aT$ 的分离性检验。两构造在态射上分别逐分量作用和限制到纤维。
从 $p$ 出发，$P_{B_p}=T\times_{aT}F$，层化保有限极限，故 $aP_{B_p}\cong F$ 且与到 $aT$ 的映射相容。从 $B$ 出发，比较映射将 $b$ 送到 $\eta(s,b)$。若两个像相等，原代表局部相等，故由 $B$ 的分离性原截面相同。给定纤维中的截面，局部选取代表 $(t,c)$。由 $\eta(t)=\eta(s)$，再细化可使 $t=s$，于是局

> 续见 proofs/imp.slice-topos.3.md
