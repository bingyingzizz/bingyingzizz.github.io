# 缩并曲率公式并代入第二 Bianchi 恒等式
`imp.schur-sectional-curvature` · 推出 · strong 边 · 根 `../`

`prop.sectional-curvature-invariance` 截面曲率的良定义性与逐点常曲率公式 + `def.ricci-curvature` Ricci 曲率 + `thm.bianchi-identity` Bianchi 恒等式 + `def.affine-connection` 仿射联络 + `thm.gram-schmidt` Gram–Schmidt 正交化 → `thm.schur-sectional-curvature` Schur 曲率引理

由逐点常截面曲率公式（`prop.sectional-curvature-invariance`），在每一点
$$R(X,Y)Z=K(p)(g(Y,Z)X-g(X,Z)Y).$$
对局部坐标标架作 Gram–Schmidt 正交化，取局部光滑单位正交标架，$K=\langle R(e_1,e_2)e_2,e_1\rangle$ 光滑。对第一、第四个位置缩并，得
$$\operatorname{Ric}_{ij}=(n-1)Kg_{ij},\qquad S=n(n-1)K.$$
将两式代入缩并第二 Bianchi 恒等式（`thm.bianchi-identity`）并用 $\nabla g=0$：
$$0=\nabla^i\left(\operatorname{Ric}_{ij}-\frac12 Sg_{ij}\right)
=-\frac{(n-1)(n-2)}2\,\nabla_jK.$$
因为 $n\ge3$，系数非零，所以 $\mathrm dK=0$，$K$ 在每张小连通坐标球上为常数，继而在

> 续见 proofs/imp.schur-sectional-curvature.2.md
