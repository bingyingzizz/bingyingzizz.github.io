# 把群元素的作用延拓为代数表示
`imp.group-algebra-representation` · 推出 · strong 边 · 根 `../`

`prop.group-ring-action` 群模与群环模的对应 + `prop.unital-representation-module` 含幺表示与左模的对应 → `prop.group-algebra-representation` 群表示与群代数的含幺表示

在群模与群环模的对应中取 $R=F$。每个 $g$ 作用为可逆线性算子，群代数上的作用由 $\theta(\sum_g a_g g)=\sum_g a_g\rho(g)$ 唯一确定。由含幺表示与左模的对应，这正是 $F[G]$ 的含幺表示。反向限制时，$g$ 与 $g^{-1}$ 的像互逆，因而得到群表示。两次对应都保持子模和态射，所以结论也适用于子表示和交织映射。
