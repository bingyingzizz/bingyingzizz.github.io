# Bianchi 恒等式　`thm.bianchi-identity`　·　说明
根 `../`

第一恒等式是曲率在每一点的代数约束，第二恒等式还涉及曲率的协变导数。把曲率算子整体改为相反数时，Ricci 张量和数量曲率同时变号，缩并公式中的相对系数不变。

Einstein 张量散度为零，因而若 $G=8\pi T$，则 $T$ 也必须具有零散度。仅凭零散度不能断言唯一性，例如给 $G$ 加上度量的任意常数倍仍有零散度。

**各层恒等式的关系。** 第一 Bianchi 已在 `prop.curvature-tensor-symmetries` 的无挠情形证明。对于一般光滑向量丛联络，`thm.chern-weil` 的证明直接给出局部曲率矩阵 $F=\mathrm dA+A\wedge A$ 满足
$$\mathrm dF+A\wedge F-F\wedge A=0,$$
即曲率的外协变微分为零。它不需要 Levi-Civita 联络。这里的第二 Bianchi 循环表达式用的是切丛上无挠的联络；再利用保度量性才能得到所写的 Ricci 缩并及 Einstein 张量的散度公式。
