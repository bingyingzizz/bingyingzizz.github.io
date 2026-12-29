# 先消去向量多项式中的变量，再作 Smith 变换
`imp.operator-presentation` · 推出 · strong 边 · 根 `../`

`thm.first-iso-module` 模的第一同构定理 + `thm.smith-normal-form` Smith 标准形 + `thm.pid-fg-module-structure` PID 上有限生成模的结构 + `prop.monic-ideal-generator` 多项式理想的唯一首一生成元 + `prop.char-poly-basic` 特征多项式的系数与根 → `prop.operator-presentation` 算子模的表示矩阵与不变因子

定义 $\Phi:R^n\to V_A$，$\sum_j x^jv_j\mapsto\sum_j A^jv_j$，其中 $v_j\in K^n$。常向量说明它满射，乘 $x$ 转成作用 $A$，故为模同态。显然 $(xI-A)R^n$ 在核内。反过来对 $j>0$，
$$x^jv-A^jv=(xI-A)\sum_{k=0}^{j-1}x^{j-1-k}A^kv.$$
因此每个向量多项式模去像后等于它的 $\Phi$ 值。核中元素都落在该像内，由模的第一同构定理得到第一个同构。

> 续见 proofs/imp.operator-presentation.2.md
