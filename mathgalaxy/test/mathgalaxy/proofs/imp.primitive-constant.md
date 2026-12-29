# 对两个原函数之差应用中值定理
`imp.primitive-constant` · 推出 · strong 边 · 根 `../`

`def.antiderivative` 原函数 + `thm.mvt` Lagrange 中值定理 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 → `prop.antiderivative-constant` 区间上原函数只差常数

若 $G$ 也是原函数，令 $H=G-F$。差商相减得 $H'=G'-F'=0$。对任意 $x<y$ 属于 $I$，$H$ 在 $[x,y]$ 上连续、内部可导，由中值定理 $H(y)-H(x)=(y-x)H'(\xi)=0$，故 $H$ 为常数。反之，加常数不改变差商，故每个 $F+C$ 仍为原函数。
