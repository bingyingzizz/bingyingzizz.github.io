# 用可表示对象的余极限和紧生成空间的指数律比较积
`imp-link.expon-condktop` · 推出 · strong 边 · 根 `../`

`thm.top-cond-adjoint` Top 与 Cond 的伴随 + `def.condensed-set` 凝聚态集 + `prop.cg-cartesian-closed` 紧生成空间是笛卡尔闭的 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `thm.density` 稠密性定理 + `thm.sheafification` 层化 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.kappa-cg-basic` 界内紧生成空间的性质与判据 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 → `cor.cond-ktop-finite-products` 底空间保有限积

写 $L(X)=X(\cdot)$ 为底空间函子。由 `thm.top-cond-adjoint`，$L$ 是左伴随，故由 `thm.right-adjoint-preserves-limits` 保余极限。它的值界内紧生成，由 `prop.kappa-cg-basic` 也紧生成。取界内可表示对象的范畴元素表示
$$X=\varinjlim_{(S,x)}\underline S,\qquad Y=\varinjlim_{(T,y)}\underline T.$$
这里索引是小范畴：每个

> 续见 proofs/imp-link.expon-condktop.2.md
