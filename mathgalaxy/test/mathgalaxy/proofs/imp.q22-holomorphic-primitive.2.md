# 链式法则与折线路径积分
`imp.q22-holomorphic-primitive` · 推出 · strong 边 · 根 `../`

`def.holomorphic-primitive` 复原函数 + `def.contour-integral` 复围道积分 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `prop.holomorphic-primitive-criterion` 复原函数存在判据

反之，若每条闭路积分为零，则两条同端点分段光滑路径一正一反拼接，得到它们积分相等。固定 $z_0\in D$，区域中的折线可达点集及其补集均为开集，由连通性知每点均能经折线抵达。定义
$$F(z)=\int_{z_0}^{z} f(\zeta)\,\mathrm d\zeta.$$
在 $z$ 的小圆盘内补上一条从 $z$ 到 $z+u$ 的线段，得到
$$\frac{F(z+u)-F(z)}u=\int_0^1 f(z+tu)\,\mathrm dt\longrightarrow f(z).$$
最后一步由 $f$ 在 $z$ 连续，且 $|tu|\le |u|$，故被积函数一致趋于 $f(z)$。这说明 $F$ 全纯且 $F'=f$。
