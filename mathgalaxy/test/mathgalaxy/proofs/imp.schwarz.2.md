# 全纯 + 最大模原理 $\implies$ Schwarz 引理
`imp.schwarz` · 推出 · strong 边 · 根 `../`

`def.holomorphic` 全纯函数 + `thm.max-modulus` 最大模原理 + `thm.taylor-complex` 全纯函数的 Taylor 展开 → `lem.schwarz` Schwarz 引理

$$|f(z)| \le |z| \qquad (z \in \mathbb{D}), \qquad |f'(0)| = |g(0)| \le 1.$$

**第四步：等号。** 若存在 $z_0 \in \mathbb{D}$ 使 $|g(z_0)| = 1$（$z_0\ne0$ 且 $|f(z_0)| = |z_0|$ 时），或 $|g(0)| = 1$（$|f'(0)| = 1$ 时），最大模原理说 $g$ 是常数 $c$ 且 $|c| = 1$，即 $f(z) = e^{i\theta} z$。

∎

> 条件 $f(0)=0$ 保证 Taylor 级数的常数项为零。因此除以 $z$ 后仍得到幂级数，商在原点可全纯延拓。
