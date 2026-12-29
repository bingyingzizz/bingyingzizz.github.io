# 匹配族与芽
`imp.stalk-of-sheafification` · 推出 · strong 边 · 根 `../`

`thm.sheafification` 层化 + `def.cech-functor` Čech 函子 + `def.stalk` 茎与芽 + `prop.covering-sieves-filter` 覆盖筛构成滤子 → `prop.stalk-of-sheafification` 层化不改变茎

由茎的定义，考察一次 Čech 加构造 $T\to T^+$。$x$ 处任一 $T^+$ 的芽可由邻域上的覆盖匹配族代表，在开集景中覆盖筛含有某个开覆盖所生成的筛，故取其中含 $x$ 的一支，限制后该族就是这一支的截面的像，故茎上映满。若两个原截面的芽映到同一芽，则在某个共同邻域上二者的像相等，由覆盖细化的滤过余极限定义，在某个覆盖上两原截面逐支相等。取含 $x$ 的一支便知原芽相同。再对 $T^+$ 重复一次即得结论。
