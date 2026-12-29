# 沿切向量微分球面的外单位法向
`imp.sphere-curvature` · 推出 · strong 边 · 根 `../`

`def.weingarten-map` Weingarten 变换 + `def.mean-curvature` 平均曲率 + `thm.gauss-equation` Gauss 方程 + `def.second-fundamental-form` 第二基本形式 + `def.eigenvalue` 特征值与特征向量 → `ex.sphere-curvature` 球面的曲率

取过 $x$ 的球面曲线 $\gamma$，使 $\gamma(0)=x$、$\gamma'(0)=v$。由 $n(\gamma(t))=\gamma(t)/R$ 得 $\mathrm dn_x(v)=v/R$，所以形算子为 $W_x=-\operatorname{id}/R$。对任意切向量 $v,w$，
$$II_x(v,w)=g_x(W_xv,w)=-g_x(v,w)/R.$$
形算子的两个特征值都为 $-1/R$，它们的算术平均为 $-1/R$，乘积为 $1/R^2$。反转法向使形算子乘以 $-1$，因此迹变号而二维行列式不变。
