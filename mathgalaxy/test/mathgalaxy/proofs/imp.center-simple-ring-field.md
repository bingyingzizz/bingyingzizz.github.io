# 由单性构造非零中心元的逆
`imp.center-simple-ring-field` · 推出 · strong 边 · 根 `../`

`def.simple-ring` 单环 + `def.field` 域 + `def.ideal` 理想 + `prop.ring-center-subring` 环的中心是交换子环 + `def.ring-center` 环的中心 → `lem.center-simple-ring-field` 单环的中心是域

由环的中心是交换子环，$Z(R)$ 含与 $R$ 相同的单位元 $1\ne0$。取非零 $z\in Z(R)$。由中心的定义，$z$ 与每个环元交换，故 $Rz$ 是非零双边理想，由单性 $Rz=R$，存在 $x$ 使 $xz=1=zx$。

对任意 $r\in R$，由 $zr=rz$ 左右同乘 $x$ 得 $rx=xr$，所以 $x\in Z(R)$。 ∎

> 单环 $R$ 的环中心 $Z(R)$ 是域，每个非零中心元的逆仍在中心。
