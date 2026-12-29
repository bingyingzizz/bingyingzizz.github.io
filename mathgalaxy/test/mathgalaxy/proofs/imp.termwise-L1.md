# 用绝对值级数控制部分和，再用控制收敛逐项积分
`imp.termwise-L1` · 推出 · strong 边 · 根 `../`

`thm.termwise-integration` 逐项积分 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.measurable-closure` 可测函数的封闭性 + `prop.finite-integral-consequences` 积分有限的后果 + `thm.dct` 控制收敛定理 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 + `prop.integral-abs-ineq` 积分绝对值不等式 → `thm.termwise-L1` L¹ 的逐项积分

设 $\sum_j \int |f_j| < \infty$。

**① 绝对收敛 a.e.。** 令 $g = \sum_j |f_j| \in L^+$。由非负函数的逐项积分，

$$\int g = \sum_j \int |f_j| < \infty$$

由「积分有限的后果」，$g < \infty \text{a.e.}$，即 $\sum_j |f_j(x)| < \infty$ 对几乎处处的 $x$ 成立。所以 $\sum_j f_j(x)$ 对几乎处处的 $x$ **绝对收敛**。

> 续见 proofs/imp.termwise-L1.2.md
