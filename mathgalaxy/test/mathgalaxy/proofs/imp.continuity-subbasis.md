# 把开集写成有限交的并，再取原像
`imp.continuity-subbasis` · 推出 · strong 边 · 根 `../`

`def.continuous-map` 连续映射 + `def.topology-base` 基与子基 + `prop.preimage-operations` 原像保持并、交与补 → `prop.continuity-subbasis` 连续性的基与子基判据

若 $f$ 连续，则基或子基中的元素都是开集，原像自然开。反之，每个开集都是 $\mathcal S$ 中元素的有限交的任意并（基的情形只用单项交即可）。由原像保持并与交，原像就是相应开原像的有限交的并，仍为开集。空交对应整个 $X$，空并对应空集。
