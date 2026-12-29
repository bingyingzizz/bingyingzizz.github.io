# 先将离散情形化到有限生成子群，再用紧商检验满性
`imp.pontryagin-compact-discrete-bidual` · 推出 · strong 边 · 根 `../`

**有限生成情形。** 由 `thm.pid-fg-module-structure`，$F$ 是有限多个 $\mathbb Z$ 和 $\mathbb Z/n\mathbb Z$ 的直积。对偶保持有限直积，只须分因子检验。
- $\widehat{\mathbb Z}\cong\mathbb T$，同构是在 $1$ 处求值，逆映射 $z\mapsto(k\mapsto z^k)$ 逐坐标连续。任一圆群特征标沿 $t\mapsto e^{2\pi it}$ 拉回后，由 `prop.pontryagin-finite-dim-banach` 形如 $t\mapsto e^{2\pi iat}$。周期为 $1$ 迫使 $a\in\mathbb Z$，故该特征标就是在整数 $a$ 处求值。
- $\widehat{\mathbb Z/n\mathbb Z}$ 同样在 $1$ 处求值即为 $n$ 次单位根群。由 `prop.roots-of-unity-cyclic`，它是 $n$ 阶循环群。其特征标由一个生成元的像决定，而该像的 $n$ 次幂为 $1$，故仍在这个群中。于是该像是生成元的某个整数次幂，对应于在这个整数的剩余类处求值。

> 续见 proofs/imp.pontryagin-compact-discrete-bidual.6.md
