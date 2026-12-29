# 用括号公式比较对合性与外微分在核上的取值
`imp.codimension-one-involutive` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `prop.exterior-derivative-one-form` 一形式外微分的括号公式 + `prop.distribution-one-form-kernel` 余维一分布与一形式的核 → `prop.codimension-one-involutive` 余维一分布的对合判据

**(1) 与 (2) 等价。** 设 $X,Y$ 是开集 $U$ 上取值于 $\mathcal D$ 的光滑向量场，则 $\omega(X)=\omega(Y)=0$。由 `prop.exterior-derivative-one-form`，
$$\mathrm d\omega(X,Y)=-\omega([X,Y]).$$
若 (2) 成立，则 $\omega([X,Y])=0$，即 $[X,Y]$ 取值于 $\mathcal D$，故 $\mathcal D$ 对合。反过来设 $\mathcal D$ 对合。对 $u,v\in\mathcal D_p$，用 $p$ 附近局部标架的常系数线性组合得到取值于 $\mathcal D$ 的光滑向量场 $X,Y$，使 $X_p=u$、$Y_p=v$。于是 $\mathrm d\omega_p(u,v)=-\omega_p([X,Y]_p)=0$。

> 续见 proofs/imp.codimension-one-involutive.3.md
