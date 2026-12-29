# 逐项检验中心的减法、乘法与单位元
`imp.ring-center-subring` · 推出 · strong 边 · 根 `../`

`def.ring-center` 环的中心 + `def.ring` 环 → `prop.ring-center-subring` 环的中心是交换子环

对任意 $r\in R$，有 $0r=r0$ 及 $1_Rr=r1_R$，故 $0,1_R\in Z(R)$。若 $z,w\in Z(R)$，则由分配律和结合律，

$$ (z-w)r=zr-wr=rz-rw=r(z-w),\qquad (zw)r=z(wr)=z(rw)=(zr)w=r(zw).$$

因此 $Z(R)$ 对减法和乘法封闭，继承 $R$ 的结合律和分配律，单位元仍为 $1_R$。由定义，任取 $z,w\in Z(R)$，把 $w$ 视作 $R$ 中的元素即得 $zw=wz$，所以中心交换。若 $R$ 交换，每个元素都居中，故中心为全环；若 $R$ 为零环，该结论同样成立。

> 有乘法单位元的环 $R$ 的中心 $Z(R)$ 在原运算下是交换子环，单位元仍是 $1_R$。若 $R$ 非零，中心也非零。若 $R$ 交换，则 $Z(R)=R$，包括零环。
