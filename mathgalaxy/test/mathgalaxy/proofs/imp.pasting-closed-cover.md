# 把闭集的原像分到各闭片上
`imp.pasting-closed-cover` · 推出 · strong 边 · 根 `../`

`def.closed-set` 闭集与闭包 + `def.continuous-map` 连续映射 + `def.subspace-topology` 子空间拓扑 + `prop.preimage-operations` 原像保持并、交与补 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `prop.pasting-closed-cover` 有限闭覆盖的粘贴引理

对 $x\in X$，取含 $x$ 的任一 $A_k$，令 $f(x)=f_k(x)$。相容条件说明这个值与 $k$ 的选取无关，所以 $f$ 良定义。限制条件 $f|_{A_k}=f_k$ 又确定了每一点的值，故 $f$ 唯一。

> 续见 proofs/imp.pasting-closed-cover.2.md
