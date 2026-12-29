# 用三角不等式比较尾项和两个候选极限
`imp.measure-limit-unique` · 推出 · strong 边 · 根 `../`

`def.convergence-in-measure` 依测度收敛 + `def.cauchy-in-measure` 依测度 Cauchy + `thm.cauchy-in-measure` 依测度 Cauchy ⟹ 收敛 + `prop.measure-basic` 测度的基本性质 → `prop.measure-limit-unique` 依测度极限的唯一性与收敛子列

若 $|f_n-f_m|\ge t>0$，则 $|f_n-f|$ 与 $|f_m-f|$ 至少有一个大于 $t/3$。两坏集的测度都趋零，故为依测度 Cauchy 列。

若 $g$ 也是依测度极限，则 $\{|f-g|>t\}$ 包含于 $\{|f-f_n|>t/2\}$ 和 $\{|f_n-g|>t/2\}$ 的并。令 $n\to\infty$ 得左侧测度为零，再对 $t=1/k$ 取可数并得唯一性。依测度 Cauchy 定理给出子列几乎处处收敛到某个依测度极限，由唯一性即可改为 $f$。
