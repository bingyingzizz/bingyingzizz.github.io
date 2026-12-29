# 体积形式　`def.volume-form`　·　说明
根 `../`

一般处处非零的最高次形式确定定向但不确定度量。给定度量与定向后，黎曼体积形式是与之相容、逐点范数为一的最高次形式；反转定向使其取负。非零形式的正函数倍仍可给出同一方向，却未必是同一个黎曼体积形式。

密度 $\mathrm d\mu_g=|\mathrm dV_g|$ 不依赖定向，见 `def.volume-density`。保向二维坐标下，$\mathrm dV_g=\sqrt{EG-F^2}\,\mathrm du\wedge\mathrm dv$，无符号的面积密度见 `def.area-element`。低次数形式可沿相应维数的参数链或子流形拉回积分，而不能直接在整个高维流形上作为顶次形式积分。

例：标准定向与度量下 $\mathbb R^3$ 的 $\mathrm dx\wedge\mathrm dy\wedge\mathrm dz$；半径 $R$ 的球面在正向球坐标片上的 $R^2\sin\theta\,\mathrm d\theta\wedge\mathrm d\varphi$，其整体积分为 $4\pi R^2$。球坐标片不包含两极，体积形式在两极仍光滑且非零。
