# 先检验可积性，再用 Hölder 不等式
`imp.minkowski` · 推出 · strong 边 · 根 `../`

`thm.holder` Hölder 不等式 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.measurable-closure` 可测函数的封闭性 → `thm.minkowski` Minkowski 不等式

在 $\mathcal L^p$ 上，函数加法与数乘保持可测性，并由

$$|f+g|^p\le 2^p(|f|^p+|g|^p),\qquad \|cf\|_p=|c|\|f\|_p$$

保持有限性。更换几乎处处相等的代表元不改变运算所得的等价类，也不改变积分。对 $|f|^p$ 用非负函数的零积分判据，得到 $\|f\|_p=0$ 当且仅当 $[f]=[0]$。这些事实对所有 $0<p<\infty$ 都成立。

$p=1$ 时对 $|f+g|\le|f|+|g|$ 积分即可。若 $p>1$，令 $q=p/(p-1)$。由 $(p-1)q=p$ 知 $|f+g|^{p-1}\in L^q$，两次使用 Hölder 不等式给出

$$\|f+g\|_p^p\le\int(|f|+|g|)|f+g|^{p-1}\le(\|f\|_p+\|g\|_p)\|f+g\|_p^{p-1}.$$

> 续见 proofs/imp.minkowski.2.md
