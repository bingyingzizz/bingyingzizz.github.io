# 将实坐标增量改写为复增量和它的共轭
`imp.wirtinger-expansion` · 推出 · strong 边 · 根 `../`

`def.total-differential` 可微与全微分 + `prop.differential-directions` 全微分决定方向导数 + `def.complex-partial` 复偏导数 → `prop.wirtinger-expansion` Wirtinger 导数与实微分

由实可微及全微分在两个坐标方向上的取值，一阶项为 $f_x\Delta x+f_y\Delta y$。代入 $\Delta x=(\Delta z+\overline{\Delta z})/2$ 与 $\Delta y=(\Delta z-\overline{\Delta z})/(2i)$，由复偏导定义即得展开。两个系数由增量**唯一**决定：若 $A\Delta z + B\overline{\Delta z} = a\Delta z + b\overline{\Delta z} + o(\Delta z)$，分别取 $\Delta z = t$（$t$ 为实数）与 $\Delta z = it$，令 $t \to 0$ 即得 $A = a$、$B = b$。
