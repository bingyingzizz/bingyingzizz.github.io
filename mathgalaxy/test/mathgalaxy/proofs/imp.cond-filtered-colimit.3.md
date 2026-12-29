# 滤过余极限与层条件中的有限极限交换
`imp.cond-filtered-colimit` · 推出 · strong 边 · 根 `../`

`prop.condensed-criterion` 凝聚态集的刻画 + `prop.filtered-exact` 滤过余极限正合 + `def.filtered-category` 滤过范畴 + `prop.cond-limits-colimits` Cond 的极限与余极限 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 → `prop.cond-filtered-colimit` 凝聚态集的滤过余极限

**第 3 条。** 对 $I$ 中任一箭头 $a:i\to k$，过渡态射 $X_i\to X_k$ 是单态射。用 $\underline S$ 测试并由 `prop.condensation-sheaf`，$X_i(S)\to X_k(S)$ 是单射。设 $x,x'\in X_i(S)$ 在余极限中有相同的像，则存在箭头 $a,b:i\to k$ 使 $a_*x=b_*x'$。事实上，在不交并构造的集合余极限中，相等由有限条沿过渡映射的识别组成；由 `prop.filtered-finite-cocones`，这条有限折线有共同余锥，沿余锥的箭头输送后两端就相等。按 `def.filtered-category`，取 $c:k\to l$ 使 $ca=cb$，便得 $(ca)_*x=(ca)_*x'$，

> 续见 proofs/imp.cond-filtered-colimit.4.md
