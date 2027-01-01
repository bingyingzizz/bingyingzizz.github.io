# 通过评价与光滑截断函数证明双向对应
`imp.affine-connection-bundle-equivalence` · 推出 · strong 边 · 根 `../`

`def.vector-bundle-connection` 向量丛上的联络与曲率 + `def.affine-connection` 仿射联络 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `def.bundle-section` 丛的截面 + `def.vector-field` 向量场 + `thm.smooth-partition-unity` 光滑单位分解 + `def.form-on-manifold` 微分形式 → `prop.affine-connection-bundle-equivalence` 切丛联络与仿射联络等价

间为零，结论也成立。

> 设 $M$ 为光滑流形，把 $TM$ 看成实光滑向量丛。$TM$ 上的向量丛联络
$$D:\Gamma(TM)\to\Omega^1(M;TM)$$
与 $M$ 上的仿射联络 $\nabla:\mathfrak X(M)\times\mathfrak X(M)\to\mathfrak X(M)$ 一一对应，通过
$$(\nabla_XY)_p=(DY)_p(X_p)$$
及其逆给出。该对应不要求给 $M$ 指定度量，也不要求联络无挠。
