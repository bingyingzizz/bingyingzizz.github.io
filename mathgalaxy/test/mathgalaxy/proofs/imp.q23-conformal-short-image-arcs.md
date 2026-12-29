# 长度–面积不等式与有限 Dirichlet 积分
`imp.q23-conformal-short-image-arcs` · 推出 · strong 边 · 根 `../`

`thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.tonelli` Tonelli 定理 + `thm.change-of-variables-manifold` 流形上的换元公式 + `prop.holomorphic-real-jacobian` 复可微映射的实 Jacobi 行列式 + `thm.cauchy-higher-derivative` 高阶导数公式 + `thm.real-complete-metric` ℝ 是完备度量空间 + `def.biholomorphic` 双全纯映射 → `prop.conformal-short-image-arcs` 共形映射下的短像弧

记 $f=g^{-1}$、$\Gamma=\partial\Omega$。固定 $\xi\in\partial\mathbb D$。令 $C_r=\mathbb D\cap\{|z-\xi|=r\}$，$D_r=\mathbb D\cap B(\xi,r)$，其中 $0<r<1$。$C_r$ 是一条长度至多为 $\pi r$ 的开圆弧。记像弧长度为 $L(r)=\int_{C_r}|g'(z)|\,ds$。在紧子弧上对 $1$ 与 $|g'|$ 用 `thm.cauchy-schwarz`，再穷尽全弧，得

$$L(r)^2\le\pi r\int_{C_r}|g'(z)|^2\,ds.$$

> 续见 proofs/imp.q23-conformal-short-image-arcs.2.md
