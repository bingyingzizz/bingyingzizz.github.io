# 由留数与全纯差商恢复两种积分公式
`imp.derived-cif-from-residue` · 推出 · strong 边 · 根 `../`

`thm.residue` 留数定理 + `thm.riemann-removable` Riemann 可去奇点定理 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `prop.winding-integral` 绕数的积分表示 → `thm.cauchy-integral-formula` Cauchy 积分公式

在两种情形中，令 $h(\zeta)=(f(\zeta)-f(z))/(\zeta-z)$。它在 $z$ 处有有限极限 $f^\prime(z)$，由可去奇点定理全纯延拓。故
$$\frac{f(\zeta)}{\zeta-z}=\frac{f(z)}{\zeta-z}+h(\zeta).$$
若 $f(z)\ne0$，左端在 $z$ 有一阶极点，留数为 $f(z)$。若 $f(z)=0$，奇点可去，留数仍等于 $f(z)=0$。

> 续见 proofs/imp.derived-cif-from-residue.2.md
