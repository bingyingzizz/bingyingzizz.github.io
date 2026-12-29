# 一般正交标架下的局部公式与三角剖分
`imp.gauss-bonnet` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `def.gauss-curvature` Gauss 曲率 + `prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `def.curvature-tensor` Riemann 曲率张量 + `thm.stokes` Stokes 定理 + `thm.euler-characteristic` Euler 示性数 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.winding-homotopy` 绕数的同伦不变性 → `thm.gauss-bonnet` Gauss–Bonnet 定理

由曲率算子的定义和上述联络形式，$\langle R(X,Y)e_2,e_1\rangle=X\eta(Y)-Y\eta(X)-\eta([X,Y])=(\mathrm d\eta)(X,Y)$，两次联络的二次项都沿 $e_2$，故投到 $e_1$ 后为零。在 $X=e_1,Y=e_2$ 下得到 $\mathrm d\omega^1_{\ 2}=K\,\omega^1\wedge\omega^2=K\,\mathrm dA$。因此
$$\int_{\partial D}k_{g}\,\mathrm{d}s = 2\pi-\sum_{i}(\pi-\alpha_{i})-\int_{D}K\,\mathrm{d}A,$$
移项即得


> 续见 proofs/imp.gauss-bonnet.7.md
