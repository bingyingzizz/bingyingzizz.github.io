# 先消去向量多项式中的变量，再作 Smith 变换
`imp.operator-presentation` · 推出 · strong 边 · 根 `../`

`thm.first-iso-module` 模的第一同构定理 + `thm.smith-normal-form` Smith 标准形 + `thm.pid-fg-module-structure` PID 上有限生成模的结构 + `prop.monic-ideal-generator` 多项式理想的唯一首一生成元 + `prop.char-poly-basic` 特征多项式的系数与根 → `prop.operator-presentation` 算子模的表示矩阵与不变因子

常向量中的标准基已生成 $V_A$，故这是有限生成模。上式的各 $d_i$ 均非零、非单位且按整除排列。由 `thm.pid-fg-module-structure`，它们生成的主理想依次由 $V_A$ 的同构类唯一确定。同一非零理想的首一生成元唯一，所以这些 $d_i$ 也逐项唯一。
