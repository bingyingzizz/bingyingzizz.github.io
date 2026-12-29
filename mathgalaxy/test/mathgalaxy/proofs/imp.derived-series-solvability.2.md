# 导出列与任意次正规列逐级比较
`imp.derived-series-solvability` · 推出 · strong 边 · 根 `../`

`prop.commutator-quotient-criterion` 交换商与换位子群 + `def.solvable-group` 可解群 + `def.commutator-subgroup` 换位子群 + `def.derived-series` 导出列 + `def.subnormal-series` 次正规列 + `thm.induction` 归纳原理与递推定义 → `prop.derived-series-solvability` 可解性的导出列判据

反之设 $G=H_0\supseteq H_1\supseteq\cdots\supseteq H_s=\{e\}$，每个 $H_{k+1}$ 在 $H_k$ 中正规且商交换。由交换商判据 $[H_k,H_k]\subseteq H_{k+1}$。显然 $G^{(0)}=H_0$。若 $G^{(k)}\subseteq H_k$，则 $G^{(k+1)}=[G^{(k)},G^{(k)}]\subseteq[H_k,H_k]\subseteq H_{k+1}$。由归纳法，$G^{(s)}$ 平凡。若这一条各商交换的次正规列长为 $s$，则导出列首次达到平凡群的次数不超过 $s$；而达到平凡群时截短并倒序的导出列本身就是一条同样长度的次正规列。因此最小次数就是所求最短长度（平凡群为零）。
