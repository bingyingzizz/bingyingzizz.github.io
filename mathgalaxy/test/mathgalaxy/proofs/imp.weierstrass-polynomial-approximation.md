# 仿射换元后对实部、虚部分别作 Bernstein 逼近
`imp.weierstrass-polynomial-approximation` · 推出 · strong 边 · 根 `../`

`thm.bernstein-approximation` Bernstein 多项式逼近 → `thm.weierstrass-polynomial-approximation` Weierstrass 多项式逼近定理

先设 $f$ 实值且 $a<b$。函数 $t\mapsto f(a+(b-a)t)$ 在 $[0,1]$ 上连续，其 Bernstein 多项式一致收敛于它。代回仿射变量 $t=(x-a)/(b-a)$ 仍为实系数多项式。$a=b$ 时取常数。

一般的复值 $f$：对实部与虚部分别取逼近多项式，以虚数单位组合。误差不超过两部分误差之和。 ∎

> 逼近多项式由函数在等分点的值显式写出，误差只靠二项权重的一阶、二阶矩和一致连续性控制。
