# 超限递归把选择函数展开成良序
`def-link.recursion-wellordering` · 推出 · strong 边 · 根 `../`

`thm.recursion-wellorder` 超限递归 + `thm.hartogs` Hartogs 定理 + `ax.choice` 选择公理 → `thm.wellordering` 良序定理

**断言：存在 $\alpha_{0} < \kappa$ 使 $X \setminus f[\alpha_{0}] = \emptyset$。** 若不然，则对每个 $\alpha < \kappa$ 都有 $f(\alpha) = c(X\setminus f[\alpha]) \in X \setminus f[\alpha]$，于是 $\beta < \alpha \implies f(\alpha) \ne f(\beta)$，$f : \kappa \to X$ 是单射，与「$\kappa$ 不能单射进 $X$」矛盾。

取这样的最小 $\alpha_{0}$。则 $f\upharpoonright\alpha_{0} : \alpha_{0} \to X$ 单射（同上）且满射（$f[\alpha_{0}] = X$），是双射。把 $\alpha_{0}$ 的良序经 $f$ 搬到 $X$ 上，得 $X$ 的良序。∎

> 证明良序定理时用超限递归沿良序一步步往下取元素。
