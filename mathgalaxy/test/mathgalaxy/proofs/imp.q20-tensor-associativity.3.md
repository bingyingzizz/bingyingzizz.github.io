# 用两次平衡万有性质重括号
`imp.q20-tensor-associativity` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.bimodule` 双模 → `prop.tensor-associativity` 双模张量积的结合律

反向固定 $m$，$(n,p)\mapsto(m\otimes n)\otimes p$ 满足 $T$ 的平衡条件，诱导 $v_m:N\otimes_T P\to(M\otimes_R N)\otimes_T P$。同理 $v_m$ 随 $m$ 可加且 $v_{mr}(y)=v_m(ry)$，从而给出反向映射。两种复合在三重纯张量上为恒等，映射还与第一因子的左 $S$-作用交换。

对相应双模及左模的同态，先施映射或先重括号都在每个三重纯张量上取同一值，故自然。
