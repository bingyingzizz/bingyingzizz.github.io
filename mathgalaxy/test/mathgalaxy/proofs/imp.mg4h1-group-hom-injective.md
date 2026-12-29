# 把两个像相等化为一个元素落在核中
`imp.mg4h1-group-hom-injective` · 推出 · strong 边 · 根 `../`

`def.group-hom` 群同态 + `def.group-kernel` 群同态的核 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 → `lem.group-hom-injective` 群同态的单射判据

由群同态保单位元与逆元，$\varphi(e_G)=e_H$ 且 $\varphi(h^{-1})=\varphi(h)^{-1}$。若 $\varphi$ 单射，则 $\varphi(g)=e_H=\varphi(e_G)$ 蕴含 $g=e_G$。反之若核平凡且 $\varphi(g)=\varphi(h)$，由群同态的乘法性质得 $\varphi(h^{-1}g)=\varphi(h)^{-1}\varphi(g)=e_H$，故 $h^{-1}g=e_G$，从而 $g=h$。

> 设 $\varphi:G\to H$ 为群同态，则 $\varphi$ 单射当且仅当 $\ker\varphi=\{e_G\}$。
