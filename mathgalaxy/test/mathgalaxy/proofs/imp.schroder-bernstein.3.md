# 交替迭代两个单射，把定义域分成两块
`imp.schroder-bernstein` · 推出 · strong 边 · 根 `../`

`def.bijection` 单射 / 满射 / 双射 + `thm.induction` 归纳原理与递推定义 + `prop.image-operations` 像保持并与单射判据 + `prop.image-preimage-laws` 像与原像的包含判据 → `thm.schroder-bernstein` Schröder–Bernstein 定理

**④ $h$ 是满射。** 若 $b \in B$：令 $a = g(b) \in A$。

若 $a \in A^{\sharp}$，则 $h(a) = g^{-1}(a) = b$；若 $a \in A^{*}$，则 $a \in A_n$ 对某个 $n \ge 1$（因为 $a = g(b)$ 落在 $g(B)$ 里），于是 $a = g(f(a'))$ 对某个 $a' \in A_{n-1} \subseteq A^{*}$，由 $g$ 单射得 $f(a') = b$，即 $h(a') = b$。

综上 $h$ 是双射，故 $\#A = \#B$。∎
