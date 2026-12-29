# 以截面纤维构造切片等价
`imp.slice-topos` · 推出 · strong 边 · 根 `../`

`def.slice-category` 切片范畴 + `def.induced-topology` 诱导拓扑 + `prop.slice-covering-sieve` 切片里的覆盖筛 + `prop.cocontinuous-covering-lifting` 余连续函子的覆盖提升判据 + `thm.sheafification` 层化 → `prop.slice-topos` 切片拓扑斯

记层化为 $a$，单位为 $\eta$。对 $(U,s)$，基底筛中的每支箭头 $u:V\to U$ 唯一提升为 $(V,s|_V)\to(U,s)$。由 `prop.slice-covering-sieve`，$U$ 的覆盖筛的全体提升覆盖 $(U,s)$。故由 `prop.cocontinuous-covering-lifting`，$j_T$ 余连续并诱导拓扑斯态射，其逆像是预复合再层化。按 `def.induced-topology`，$j_T$ 又是连续的，所以基底层 $A$ 的预复合 $(U,s)\mapsto A(U)$ 已经是层，逆像就是预复合。

> 续见 proofs/imp.slice-topos.2.md
