# 比较部分和与 Abel 平均
`imp.abel-means-bounded-partial-sums` · 推出 · strong 边 · 根 `../`

`thm.geometric-series` 几何级数 + `def.series` 级数收敛 + `prop.complex-triangle` 模长的三角不等式 + `thm.comparison-test` 比较判别法 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 → `lem.abel-means-bounded-partial-sums` Abel 平均有界时的部分和有界性

因 $|c_k|r^k\le Mr^k$，与几何级数比较可知 $A_r$ 绝对收敛，故其尾和的模不超过各项模之和。对 $n\ge2$ 取 $r=1-1/n$。则
$$s_n-A_r=\sum_{k=1}^{n}c_k(1-r^k)-\sum_{k>n}c_kr^k.$$
由 $1-r^k\le k(1-r)$，第一个和的绝对值不超过 $Mn(1-r)=M$。第二个和的绝对值不超过 $(M/n)\sum_{k>n}r^k\le M/(n(1-r))=M$。由三角不等式，$|s_n-A_r|\le2M$，故 $|s_n|\le|A_r|+2M$。

不等式 $1-r^k\le k(1-r)$ 也可由等比和看出：左端等于 $1-r$ 乘以前 $k$ 个从零次起的幂之和，每项不超过一。由 Abel 平均有界，所得界与 $n$ 无关，首项也有限。 ∎
