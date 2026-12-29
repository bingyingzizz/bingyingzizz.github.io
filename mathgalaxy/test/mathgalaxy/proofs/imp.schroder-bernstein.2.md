# 交替迭代两个单射，把定义域分成两块
`imp.schroder-bernstein` · 推出 · strong 边 · 根 `../`

`def.bijection` 单射 / 满射 / 双射 + `thm.induction` 归纳原理与递推定义 + `prop.image-operations` 像保持并与单射判据 + `prop.image-preimage-laws` 像与原像的包含判据 → `thm.schroder-bernstein` Schröder–Bernstein 定理

要说明：$a \in A^{\sharp}$ 时 $a \in g(B)$，所以 $g^{-1}(a)$ 有意义。这里 $g^{-1}$ 是限制陪域到 $g(B)$ 后的逆映射。下文对集合写 $g^{-1}(D)$ 时则表示原像。事实上若 $a \notin g(B)$ 则 $a \in A_0 \subseteq A^{*}$，与 $a \in A^{\sharp}$ 矛盾。

**③ $h$ 是单射。** 分三种情况：同在 $A^{*}$ 上由 $f$ 单射；同在 $A^{\sharp}$ 上由 $g$ 单射；一边一个时，$h(A^{*}) = f(A^{*})$ 而

$$f(A^{*}) = \bigcup_{n} f(A_n) = \bigcup_{n} g^{-1}(A_{n+1}) \subseteq g^{-1}(A^{*} \setminus A_0)$$

与 $h(A^{\sharp}) = g^{-1}(A^{\sharp})$ 不相交 —— 因为 $A^{\sharp} \cap (A^{*} \setminus A_0) = \emptyset$。

> 续见 proofs/imp.schroder-bernstein.3.md
