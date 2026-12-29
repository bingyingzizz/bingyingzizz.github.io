# 用绝对值级数控制部分和，再用控制收敛逐项积分
`imp.termwise-L1` · 推出 · strong 边 · 根 `../`

`thm.termwise-integration` 逐项积分 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.measurable-closure` 可测函数的封闭性 + `prop.finite-integral-consequences` 积分有限的后果 + `thm.dct` 控制收敛定理 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 + `prop.integral-abs-ineq` 积分绝对值不等式 → `thm.termwise-L1` L¹ 的逐项积分

$$\int f = \lim_{N\to\infty} \int s_N = \lim_{N\to\infty} \sum_{j\le N} \int f_j = \sum_{j=1}^{\infty} \int f_j$$

（中间一步用 $L^{1}$ 的线性。）由积分绝对值不等式，$\sum_j|\int f_j|\le\sum_j\int|f_j|<\infty$。
