# 积分配对的两侧表示与自然求值映射
`imp.lp-reflexive` · 推出 · strong 边 · 根 `../`

`thm.riesz-representation-lp` Riesz 表示定理（Lᵖ 空间） + `thm.riesz-perfect-pairing` Riesz 表示定理（完美配对） → `cor.lp-reflexive` L^p 自反

现在用 `thm.riesz-perfect-pairing` 第三条的反向推导。两侧表示都成立，故 $L^p$ 和 $L^q$ 都自反。具体地，任取 $\xi\in (L^p)^{**}$，将它沿第一映射拉回，得到 $g\mapsto \xi(B(\cdot,g))$。第二映射给出 $f\in L^p$ 使其等于 $B(f,g)$。每个 $\psi\in(L^p)^*$ 都能写成 $B(\cdot,g)$，故 $\xi(\psi)=B(f,g)=\psi(f)$。所得满射正是自然求值映射。

> 两次积分表示都对任意测度成立。端点处只有单侧表示时不能使用双侧满射判据。
