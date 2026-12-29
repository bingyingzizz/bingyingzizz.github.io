# 对群作用取平均得到幂等投影
`imp.fixed-space-dimension` · 推出 · strong 边 · 根 `../`

`cor.idempotent-diagonal` 幂等算子的对角形 + `prop.trace-basic` 迹的线性、循环性与相似不变性 + `def.group-representation` 有限群表示 + `def.group-character` 群特征标 + `def.character-inner-product` 特征标配对 + `def.invariant-functor` 不变量函子 + `def.characteristic` 域的特征 → `lem.fixed-space-dimension` 不动点维数与特征标

令 $P=|G|^{-1}\sum_{g\in G}\rho(g)$。任取 $h\in G$，左乘 $h$ 置换全体求和指标，所以 $\rho(h)P=|G|^{-1}\sum_g\rho(hg)=P$。因此像包含在不动子空间 

> 续见 proofs/imp.fixed-space-dimension.2.md
