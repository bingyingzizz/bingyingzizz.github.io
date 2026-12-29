# 验证子群与共轭封闭
`imp.group-hom-kernel-normal` · 推出 · strong 边 · 根 `../`

`def.group-hom` 群同态 + `def.group-kernel` 群同态的核 + `def.group-image` 群同态的像 + `prop.subgroup-test` 子群判据 + `def.normal-subgroup` 正规子群 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 → `lem.group-hom-kernel-normal` 群同态的核是正规子群

由群同态的运算律，$\varphi$ 保单位元和逆元，且按群同态定义保乘法。

由单位元的像可知，核 $\ker\varphi$ 含定义域的单位元，像 $\operatorname{im}\varphi$ 含陪域的单位元。若 $x,y\in\ker\varphi$，则 $\varphi(xy^{-1})=1$。若 $u=\varphi(x)$、$v=\varphi(y)$ 属于像，则 $uv^{-1}=\varphi(xy^{-1})\in\operatorname{im}\varphi$。由子群判据，核与像分别是 $G$ 与 $G'$ 的子群。

> 续见 proofs/imp.group-hom-kernel-normal.2.md
