# 沿群环包含特化标量扩张的伴随
`imp.frobenius-reciprocity` · 推出 · strong 边 · 根 `../`

`prop.scalar-extension-adjunction` 标量扩张与限制互为伴随 + `prop.group-ring-action` 群模与群环模的对应 + `def.induction-restriction-representation` 诱导表示与限制表示 → `prop.frobenius-reciprocity` Frobenius 互反性

由 `prop.group-ring-action`，以 $F$ 为系数的左群模与含幺左群环模相对应，交织映射恰为相应模同态。取 $R=F[H]$、$S=F[G]$，环同态为群包含所诱导的含幺环同态。按诱导与限制的定义，沿此同态的标量扩张和标量限制正是所述两个函子。由 `prop.scalar-extension-adjunction` 得所需自然同构及求值 $w\mapsto f(1\otimes w)$。
逆对应的平衡映射为 $(x,w)\mapsto x u(w)$。由于 $u$ 是相应的 $F$-线性交织映射，它也是 $F[H]$-线性的，故对 $h\in H$ 有 $(xh)u(w)=x u(hw)$，再按有限和线性延拓即对所有 $F[H]$ 元素成立。所得张量映射是 $F[G]$-线性的，特别地把 $g\otimes w$ 送到 $g u(w)$。原同构的自

> 续见 proofs/imp.frobenius-reciprocity.2.md
