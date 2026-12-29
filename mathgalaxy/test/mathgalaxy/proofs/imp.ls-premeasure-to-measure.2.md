# F 的预测度 $\implies \mathbb{R}$ 上的 Borel 测度
`imp.ls-premeasure-to-measure` · 推出 · strong 边 · 根 `../`

`prop.ls-premeasure` 半开区间增量给出的预测度 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `thm.caratheodory-uniqueness` Carathéodory 扩张的唯一性 + `prop.measure-basic` 测度的基本性质 + `prop.borel-half-open` 实轴的半开区间生成 Borel 族 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.ls-exists` 分布函数与 Borel 测度的对应

反之，给定局部有限 Borel 测度 $\mu$。紧区间可由有限个有限测度邻域覆盖，故有界区间测度有限。令 $F(x)=\mu((0,x])$（$x>0$），$F(0)=0$，$F(x)=-\mu((x,0])$（$x<0$），这些值都是有限实数。由区间可加性，跨过零点时也有 $F(b)-F(a)=\mu((a,b])\ge0$。当 $b\downarrow a$ 时，$(a,b]$ 递减到空集，由上连续性得右连续。由唯一性，$\mu_F=\mu$。两函数给出同一测度恰当所有增量相同，即相差常数。
