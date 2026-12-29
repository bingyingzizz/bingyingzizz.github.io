# 测地变分与法坐标下的度量展开
`imp.gauss-lemma` · 推出 · strong 边 · 根 `../`

`def.exponential-map` 指数映射 + `prop.geodesic-existence` 测地线的局部存在唯一性 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `lem.normal-coord-euclidean` 法坐标的欧氏性 → `lem.gauss-lemma` Gauss 引理

在二维曲面的法坐标写 $x=\rho u(\theta)$，其中 $u=(\cos\theta,\sin\theta)$。径向与角向的坐标向量分别是 $u$ 和 $\rho u'$ 在指数映射微分下的像。上式分别取 $v=\rho u$、$w=u$ 和 $v=\rho u$、$w=\rho u'$，除以 $\rho>0$，由 $\langle u,u\rangle=1$、$\langle u,u'\rangle=0$ 得径向长度系数为 $1$，交叉项为零。由 `lem.normal-coord-euclidean`，法坐标下 $g_{ij}(x)=\delta_{ij}+O(|x|^2)$，故 $G=\rho^2g_x(u',u')=\rho^2(1+O(\rho^2))$，于是 $\sqrt G=\rho+O(\rho^3)$。
