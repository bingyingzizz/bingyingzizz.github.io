# 整体截面的左伴随是常层函子
`imp-link.topmorobj-topmorfinal` · 推出 · strong 边 · 根 `../`

`prop.lex-continuous-topos-morphism` 保有限极限的连续函子与景态射 + `prop.constant-sheaf-adjunction` 常层的伴随 + `prop.left-adjoint-unique` 左伴随唯一 + `prop.adjunction-composition` 伴随的复合 → `prop.topos-morphism-final-map` 终映射给出的拓扑斯态射

由 `prop.lex-continuous-topos-morphism`，$p$ 给出拓扑斯态射，并且 $p_*\mathcal F$ 在单点空间的全空间处取值 $\mathcal F(X)=\Gamma(X,\mathcal F)$。单点空间上的层由这个集合决定，因为空开集处的截面总是单点集。由 `prop.constant-sheaf-adjunction`，常层函子与 $p^{-1}$ 都左伴随于该整体截面函子，由 `prop.left-adjoint-unique` 得二者自然同构。记 $q=p\circ f$，则 $q_*=p_*f_*$。由 `prop.adjunction-composition` 取左伴随得到 $q^{-1}\cong f^{-1}p^{-1}$，应用于 $E$ 即得末式。
