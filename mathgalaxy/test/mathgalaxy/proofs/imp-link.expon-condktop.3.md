# 用可表示对象的余极限和紧生成空间的指数律比较积
`imp-link.expon-condktop` · 推出 · strong 边 · 根 `../`

`thm.top-cond-adjoint` Top 与 Cond 的伴随 + `def.condensed-set` 凝聚态集 + `prop.cg-cartesian-closed` 紧生成空间是笛卡尔闭的 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `thm.density` 稠密性定理 + `thm.sheafification` 层化 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.kappa-cg-basic` 界内紧生成空间的性质与判据 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 → `cor.cond-ktop-finite-products` 底空间保有限积

在 `thm.cond-topos` 给出的层拓扑斯中，与固定层作积保余极限，因为先在预层中逐项计算时集合与固定集合的积是左伴随，再用 `thm.sheafification` 把逐项余极限层化，层化又保有限积，所以 $X\times Y$ 是各 $\underline S\times\underline T$ 的相应双重余极限，而由 `prop.condensation-sheaf`，

> 续见 proofs/imp-link.expon-condktop.4.md
