# 长度–面积不等式与有限 Dirichlet 积分
`imp.q23-conformal-short-image-arcs` · 推出 · strong 边 · 根 `../`

`thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.tonelli` Tonelli 定理 + `thm.change-of-variables-manifold` 流形上的换元公式 + `prop.holomorphic-real-jacobian` 复可微映射的实 Jacobi 行列式 + `thm.cauchy-higher-derivative` 高阶导数公式 + `thm.real-complete-metric` ℝ 是完备度量空间 + `def.biholomorphic` 双全纯映射 → `prop.conformal-short-image-arcs` 共形映射下的短像弧

由 `thm.cauchy-higher-derivative`，双全纯映射及其逆光滑。以 $\xi$ 为中心作 `thm.change-of-variables-manifold` 的极坐标换元，利用非负函数的 `thm.tonelli`，以及 `prop.holomorphic-real-jacobian` 的实 Jacobian $|g'|^2$，对 $0<R<1$ 有

$$\int_0^R\frac{L(r)^2}{r}\,dr\le\pi\iint_{D_R}|g'|^2\,dx\,dy=\pi\,\operatorname{Area}(g(D_R))<\infty.$$

> 续见 proofs/imp.q23-conformal-short-image-arcs.3.md
