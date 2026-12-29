# 用可表示对象的余极限和紧生成空间的指数律比较积
`imp-link.expon-condktop` · 推出 · strong 边 · 根 `../`

`thm.top-cond-adjoint` Top 与 Cond 的伴随 + `def.condensed-set` 凝聚态集 + `prop.cg-cartesian-closed` 紧生成空间是笛卡尔闭的 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `thm.density` 稠密性定理 + `thm.sheafification` 层化 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.kappa-cg-basic` 界内紧生成空间的性质与判据 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 → `cor.cond-ktop-finite-products` 底空间保有限积

因此
$$L(X\times Y)=\varinjlim_{(S,x),(T,y)}(S\times T)\cong k\bigl(L(X)\times L(Y)\bigr).$$
同构由两个投影诱导，因而自然。终对象的底空间为一点，故保有限积。证明不需要先假设内部 Hom 与底空间的交换公式。
