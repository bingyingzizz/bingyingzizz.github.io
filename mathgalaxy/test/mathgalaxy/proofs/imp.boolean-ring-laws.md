# 分别展开二倍元与两元素和的平方
`imp.boolean-ring-laws` · 推出 · strong 边 · 根 `../`

`def.boolean-ring` 布尔环 + `def.ring` 环 → `prop.boolean-ring-laws` 布尔环的加法与交换律

由幂等性和分配律，$2x=(2x)^2=4x^2=4x$，故 $2x=0$。于是每个元素是自身的加法逆元，任一非零元素的加法阶为二。

展开 $x+y=(x+y)^2=x^2+xy+yx+y^2$，代入 $x^2=x$ 和 $y^2=y$ 并消去，得 $xy+yx=0$，即 $xy=-yx=yx$。若存在单位元，则 $x(1+x)=x+x^2=2x=0$。
