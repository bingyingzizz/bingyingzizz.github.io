# 由 Hom 与极限交换
`imp.representable-preserves-limits` · 推出 · strong 边 · 根 `../`

`def.representable` 表示函子 + `def.limit` 极限/余极限 + `def.category-of-sets` 集合范畴 Set → `prop.representable-preserves-limits` 可表函子保所有极限

$$\varprojlim(h^{X} \circ D) = \Bigl\{ (f_i)_i \in \prod_i \operatorname{Hom}(X, D(i)) : D(u) \circ f_i = f_j \Bigr\} = \operatorname{Cone}(X, D).$$

所以 $\operatorname{Hom}(X, \varprojlim D) \cong \operatorname{Cone}(X, D) = \varprojlim(h^{X} \circ D)$，这个同构是 $g \mapsto (\pi_i \circ g)_i$，也就是 $h^{X}$ 作用在极限锥 $(\pi_i)$ 上得到的锥到 $\varprojlim(h^{X}\circ D)$ 的典范比较映射。故 $h^{X}$ 保极限。上述自然同构把 $F$ 作用后的锥逐项同构到此锥，故 $F$ 也保极限。$\blacksquare$
