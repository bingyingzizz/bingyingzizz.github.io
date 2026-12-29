# 用核与余核补出双积的另一支箭头
`imp.derived-split-exact-biproduct` · 推出 · strong 边 · 根 `../`

`def.split-exact` 分裂短正合列 + `def.section-retraction` 截面与收缩 + `def.kernel-cokernel` 核与余核 + `prop.biproduct-is-product` 二元积与余积的等价性 + `def.abelian-category` 阿贝尔范畴 + `def.exact-sequence` 一般正合列 + `prop.exact-at-points` 短正合列的逐项判据 + `def.mono` 单态射与满态射 → `prop.split-exact-biproduct` 分裂引理

若列分裂，按 `def.split-exact`，将标准双积列的第二个含入和第一个投影沿列同构搬回，分别得到 $s$ 和 $r$。

反过来，短正合性给出 $i=\ker p$ 和 $p=\operatorname{coker}i$。若给定 $s$ 满足 $ps=1_C$，则 $p(1_B-sp)=0$，故有唯一 $r$ 满足 $ir=1_B-sp$。分别右复合 $i,s$ 并消去单态射 $i$，得到 $ri=1_A$、$rs=0$。

若给定 $r$ 满足 $ri=1_A$，则 $(1_B-ir)i=0$，故有唯一 $s$ 满足 $sp=1_B-ir$。分别左复合 $p,r$ 并消去满态射 $p$，得到 $ps=1_C$、$rs=0$。

> 续见 proofs/imp.derived-split-exact-biproduct.2.md
