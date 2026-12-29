# 长度–面积不等式与有限 Dirichlet 积分
`imp.q23-conformal-short-image-arcs` · 推出 · strong 边 · 根 `../`

`thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.tonelli` Tonelli 定理 + `thm.change-of-variables-manifold` 流形上的换元公式 + `prop.holomorphic-real-jacobian` 复可微映射的实 Jacobi 行列式 + `thm.cauchy-higher-derivative` 高阶导数公式 + `thm.real-complete-metric` ℝ 是完备度量空间 + `def.biholomorphic` 双全纯映射 → `prop.conformal-short-image-arcs` 共形映射下的短像弧

最后一步用 $\Omega$ 有界。由于 $\int_0^R dr/r$ 发散，对每个 $j$ 可在任意充分小的正半径范围中选 $r_j$ 使 $L(r_j)<1/j$；置 $r_0=1$，逐次取 $r_j<\min(r_{j-1},1/j)$ 即可。有限长度使尾弧长趋于零，故端点附近的像点实部、虚部分别是 Cauchy 的。由 `thm.real-complete-metric`，像弧两端均有复数极限。两个极限 $a_j,b_j$ 均在 $\Gamma$ 上，例如若一端极限 $a_j$ 在 $\Omega$ 内，则沿弧趋向相应的圆周端点时，$z=f(g(z))$ 将趋于内点 $f(a_j)$，

> 续见 proofs/imp.q23-conformal-short-image-arcs.4.md
