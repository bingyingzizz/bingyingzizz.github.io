# 用核与余核补出双积的另一支箭头
`imp.derived-split-exact-biproduct` · 推出 · strong 边 · 根 `../`

`def.split-exact` 分裂短正合列 + `def.section-retraction` 截面与收缩 + `def.kernel-cokernel` 核与余核 + `prop.biproduct-is-product` 二元积与余积的等价性 + `def.abelian-category` 阿贝尔范畴 + `def.exact-sequence` 一般正合列 + `prop.exact-at-points` 短正合列的逐项判据 + `def.mono` 单态射与满态射 → `prop.split-exact-biproduct` 分裂引理

两种情形都有 $pi=rs=0$、$ri=1_A$、$ps=1_C$ 和 $ir+sp=1_B$。由 `prop.biproduct-is-product`，$(i,s):A\oplus C\to B$ 与以 $r,p$ 为分量的映射 $B\to A\oplus C$ 互逆。因 $(i,s)\mathrm{in}_1=i$ 且 $p(i,s)=\mathrm{pr}_2$，这正是短正合列的同构。
