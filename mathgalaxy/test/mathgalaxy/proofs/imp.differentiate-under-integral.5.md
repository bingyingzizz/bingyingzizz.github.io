# 沿任意参数序列用控制收敛，沿差商方向作实投影
`imp.differentiate-under-integral` · 推出 · strong 边 · 根 `../`

`thm.dct` 控制收敛定理 + `thm.mvt` Lagrange 中值定理 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `prop.measurable-closure` 可测函数的封闭性 + `thm.heine-function-limit` 函数极限的 Heine 判据 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.measure-basic` 测度的基本性质 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 → `thm.differentiate-under-integral` 交换极限/导数与积分

固定 $x,n$。若 $h_n(x)\ne0$，取 $u=\overline{h_n(x)}/|h_n(x)|$。由 `prop.differentiable-implies-continuous`，参数函数 $t\mapsto f(x,t)$ 在整个 $[a,b]$ 上连续，包含两个端点的相对连续性。因此在以 $t_0,t_n$ 为端点的闭区间上，实函数 $\varphi(t)=\operatorname{Re}(u f(x,t))$ 连续，且在内部可导。实中值定理给出其间一点 $s$，使

> 续见 proofs/imp.differentiate-under-integral.6.md
