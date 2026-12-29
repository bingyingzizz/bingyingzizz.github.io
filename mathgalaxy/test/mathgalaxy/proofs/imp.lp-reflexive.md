# 积分配对的两侧表示与自然求值映射
`imp.lp-reflexive` · 推出 · strong 边 · 根 `../`

`thm.riesz-representation-lp` Riesz 表示定理（Lᵖ 空间） + `thm.riesz-perfect-pairing` Riesz 表示定理（完美配对） → `cor.lp-reflexive` L^p 自反

取 $1<p<\infty$，令 $q=p/(p-1)$。则 $1<q<\infty$，且 $q$ 的共轭指数又是 $p$。考察双线性配对
$$B(f,g)=\int fg\,d\mu,\qquad f\in L^p,\quad g\in L^q.$$
由 `thm.riesz-representation-lp`，映射 $g\mapsto B(\cdot,g)$ 从 $L^q$ 等距满射到 $(L^p)^*$。对 $q$ 应用同一定理，由 $gf=fg$，映射 $f\mapsto B(f,\cdot)$ 也从 $L^p$ 等距满射到 $(L^q)^*$。等距性给出两侧定范，因而配对非退化且有界。

> 续见 proofs/imp.lp-reflexive.2.md
