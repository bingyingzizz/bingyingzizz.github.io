# 一般正交标架下的局部公式与三角剖分
`imp.gauss-bonnet` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `def.gauss-curvature` Gauss 曲率 + `prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `def.curvature-tensor` Riemann 曲率张量 + `thm.stokes` Stokes 定理 + `thm.euler-characteristic` Euler 示性数 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.winding-homotopy` 绕数的同伦不变性 → `thm.gauss-bonnet` Gauss–Bonnet 定理

记 $\eta(X)=\langle\nabla_Xe_2,e_1\rangle$，并令 $\omega^1,\omega^2$ 是对偶余标架。保度量性给 $\nabla e_1=-\eta\otimes e_2$、$\nabla e_2=\eta\otimes e_1$。沿每段单位速边界写 $T=\cos\theta\,e_1+\sin\theta\,e_2$，展开 $\nabla_T T$ 并与 $JT=-\sin\theta\,e_1+\cos\theta\,e_2$ 作内积得 $k_g=\theta\prime-\eta(T)$。这就是一般正交标架的公式，无须假定坐标本身正交。因而（下文记 $\omega^1_{\ 2}=\eta$），


> 续见 proofs/imp.gauss-bonnet.3.md
