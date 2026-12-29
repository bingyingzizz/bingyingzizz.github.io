# 交替迭代两个单射，把定义域分成两块
`imp.schroder-bernstein` · 推出 · strong 边 · 根 `../`

`def.bijection` 单射 / 满射 / 双射 + `thm.induction` 归纳原理与递推定义 + `prop.image-operations` 像保持并与单射判据 + `prop.image-preimage-laws` 像与原像的包含判据 → `thm.schroder-bernstein` Schröder–Bernstein 定理

设 $f : A \to B$、$g : B \to A$ 都是单射。把 $A$ 分成两半，一半用 $f$、一半用 $g^{-1}$，拼出一个双射。

**① 造一串集合。** 令

$$A_0 := A \setminus g(B), \qquad A_{n+1} := g(f(A_n))$$

递推规则 $D\mapsto g(f(D))$ 是幂集 $\mathcal P(A)$ 的自映射，故由 `thm.induction` 确定上述序列。令

$$A^{*} := \bigcup_{n=0}^{\infty} A_n, \qquad A^{\sharp} := A \setminus A^{*}$$

**② 定义 $h : A \to B$。**

$$h(a) := \begin{cases} f(a), & a \in A^{*} \\ g^{-1}(a), & a \in A^{\sharp} \end{cases}$$

> 续见 proofs/imp.schroder-bernstein.2.md
