# 检验恒等态射是否为零
`imp.zero-object-final-criterion` · 推出 · strong 边 · 根 `../`

`def.pre-additive-category` 预加法范畴 + `def.zero-object` 零对象 + `def.final-initial` 终对象 / 始对象 → `prop.zero-object-final-criterion` 零对象与终对象

每个态射集都是阿贝尔群。固定一边的态射作复合，所得映射 $T$ 保持加法。由 $T(0)=T(0+0)=T(0)+T(0)$ 得 $T(0)=0$。因此对 $h:X\to Y$ 和 $f:Y\to Z$ 有
$$0_{Y,Z}\circ h=0_{X,Z},\qquad f\circ 0_{X,Y}=0_{X,Z}.$$

若 $M$ 是终对象或始对象，则从 $M$ 到自身的态射只有一个，故 $1_M=0_{M,M}$。

反之，设 $1_M=0_{M,M}$。对任意对象 $X$，任取 $u:X\to M$ 和 $v:M\to X$，便有
$$u=1_M\circ u=0_{X,M},\qquad v=v\circ1_M=0_{M,X}.$$
这两个方向的零态射都存在，因而两个方向的态射都恰有一个。于是 $M$ 既是终对象又是始对象，即为零对象。
