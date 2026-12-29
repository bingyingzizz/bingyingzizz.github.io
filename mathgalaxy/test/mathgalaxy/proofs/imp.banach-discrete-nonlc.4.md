# 实模消失与环面乘积的内对偶
`imp.banach-discrete-nonlc` · 推出 · strong 边 · 根 `../`

`thm.tykhonov` Tychonoff 定理 + `prop.rhom-banach-discrete-zero` 有限维实向量群到离散群的导出 Hom 消失 + `thm.gleason` Gleason 定理 + `prop.condab-section` 截面函子保极限余极限 + `lem.rhom-torus-product` 圆群乘积到离散群的导出 Hom + `def.condensed-module` 凝聚态环上的模 + `thm.cond-equiv-fchaus` 凝聚态集就是自由紧 Hausdorff 空间上的层 + `prop.stonean-free-retract` 自由紧空间的收缩核是 Stonean 空间 → `ex.nonlc-rhom` 非局部紧情形的导出 Hom

记 $D(M)=\operatorname{RHom}_{\mathbb Z}(M,\mathbb Z)$。对短正合列逆变地应用此函子，得到导出三角
$$D(T^I)\to D(\mathbb R^I)\to D(\mathbb Z^I)\to D(T^I)[1].$$
中间的实数积项为零，故末箭头是同构。由 `lem.rhom-torus-product` 取离散系数为整数群，
$$D(\mathbb Z^I)\simeq D(T^I)[1]\simeq\bigoplus_{i\in I}\mathbb Z[-1][1]=\mathbb Z\cdot I.$$
两次移位抵消，故所得直和集中在零次。
