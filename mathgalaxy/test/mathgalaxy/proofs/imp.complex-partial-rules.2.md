# 复偏导数的定义 $\implies$ 运算法则
`imp.complex-partial-rules` · 推出 · strong 边 · 根 `../`

`def.complex-partial` 复偏导数 + `prop.wirtinger-expansion` Wirtinger 导数与实微分 → `prop.complex-partial-rules` 复偏导数的运算法则

$$g(w_0 + \Delta w) - g(w_0) = \frac{\partial g}{\partial w}\,\Delta w + \frac{\partial g}{\partial \bar w}\,\overline{\Delta w} + o(\Delta w).$$

又 $\Delta w = f_z \Delta z + f_{\bar z}\overline{\Delta z} + o(\Delta z)$，取共轭得 $\overline{\Delta w} = \overline{f_z}\,\overline{\Delta z} + \overline{f_{\bar z}}\,\Delta z + o(\Delta z)$。

由内层展开有 $|\Delta w|=O(|\Delta z|)$，所以外层余项也是 $o(\Delta z)$（内层增量为零时余项为零）。代回去，按 $\Delta z$ 与 $\overline{\Delta z}$ 归并：

> 续见 proofs/imp.complex-partial-rules.3.md
