# 用指标给各集合加上互不相同的标记
`imp.choice-forms` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `def.choicefn` 选择函数 + `thm.arbitrary-product` 任意族笛卡尔积存在 + `thm.product` 笛卡尔积存在 + `prop.ordered-pair-equality` 有序对相等判据 + `ax.repl` 替换公理模式 → `prop.choice-forms` 选择公理的积与横截集形式

**三推一。** 对任意由非空集合组成的族 $F$，令 $D_X=\{X\}\times X$。由 `thm.product`，它是非空集合。由 `prop.ordered-pair-equality`，不同指标的 $D_X$ 两两不交。由 `ax.repl` 收集它们，应用第三条取横截集。该横截集本身就是选择函数的图像，因为对每个 $X\in F$ 恰有一个 $(X,x)$ 被选中，且 $x\in X$。族为空时横截集和选择函数都取空集。∎
