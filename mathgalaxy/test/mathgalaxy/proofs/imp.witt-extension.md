# 先延拓余维一的限制，再调整正交补
`imp.witt-extension` · 推出 · strong 边 · 根 `../`

`prop.form-splitting` 非退化子空间的正交分解 + `lem.equal-norm-isometry` 等二次型值向量的等距变换 → `lem.witt-extension` Witt 延拓引理

对 $\dim A$ 归纳。$A=0$ 时取恒等。否则写 $q(a)=\beta(a,a)$。若 $q$ 在 $A$ 上恒为零，则 $2\beta(u,v)=q(u+v)-q(u)-q(v)$ 恒为零，因特征不为二，这与 $A$ 非退化矛盾。取 $a\in A$ 使 $q(a)\ne0$。直线 $Ka$ 非退化，由非退化子空间的正交分解，$A=Ka\perp A_0$，其中 $A_0$ 非退化。

归纳地把 $\sigma|_{A_0}$ 延拓为 $N$ 的等距同构 $\tau$。再用一次正交分解写 $N=\sigma(A_0)\perp M$。由于 $\tau$ 与 $\sigma$ 在 $A_0$ 上相同且都保持配对，$x=\tau(a)$ 与 $y=\sigma(a)$ 均在 $M$ 中，且 $q(x)=q(y)=q(a)\ne0$。

> 续见 proofs/imp.witt-extension.2.md
