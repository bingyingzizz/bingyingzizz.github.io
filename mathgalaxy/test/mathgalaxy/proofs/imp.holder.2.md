# 零与无穷及端点分支，内点指数归一化后用 Young 不等式
`imp.holder` · 推出 · strong 边 · 根 `../`

`lem.young-inequality` Young 不等式 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `thm.holder` Hölder 不等式

现设两因子均有限且正。若 $q=\infty$，由 `prop.essential-bound`，$|g|\le\|g\|_\infty$ 几乎处处，故对不等式 $|fg|\le|f|\,\|g\|_\infty$ 两端积分即得结论；若 $p=\infty$，交换两因子。以下设 $1<p<\infty$。令 $u=|f|/\|f\|_p$、$v=|g|/\|g\|_q$，将 Young 不等式用于 $u^p,v^q$ 和权 $1/p,1/q$。由此

$$\int uv\le\int\left(\frac{u^p}{p}+\frac{v^q}{q}\right)=1.$$

乘回两个范数即得结论。等号成立当且仅当非负差的积分为零，即 Young 不等式几乎处处取等，亦即 $u^p=v^q$ 几乎处处。这等价于 $|f|^p$ 与 $|g|^q$ 几乎处处成正比例。
