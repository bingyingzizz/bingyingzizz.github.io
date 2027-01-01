# 用绝对值级数控制部分和，再用控制收敛逐项积分
`imp.termwise-L1` · 推出 · strong 边 · 根 `../`

`thm.termwise-integration` 逐项积分 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.measurable-closure` 可测函数的封闭性 + `prop.finite-integral-consequences` 积分有限则几乎处处有限 + `thm.dct` 控制收敛定理 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.integrable-domination` 可积控制判据 + `prop.integral-abs-ineq` 积分绝对值不等式 → `thm.termwise-L1` L¹ 的逐项积分

**② 定义 $f$。** 令 $f(x) = \sum_j f_j(x)$（在可测集 $\{g<\infty\}$ 上），其余点取零。它是把部分和在补集上置零后得到的可测函数列的逐点极限，故可测。又 $|f| \le g$，由 `prop.integrable-domination`，$f \in L^{1}$。

**③ 部分和被控制。** 由可积函数的线性封闭性，部分和 $s_N = \sum_{j\le N} f_j$ 可积，且由三角不等式满足 $|s_N| \le g \in L^1$。

**④ 用 DCT。** $s_N \to f$ a.e.，且被 $g$ 控制，故

> 续见 proofs/imp.termwise-L1.3.md
