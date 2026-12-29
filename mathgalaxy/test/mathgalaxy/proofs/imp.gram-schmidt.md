# 逐次减去正交分量并归一化
`imp.gram-schmidt` · 推出 · strong 边 · 根 `../`

`def.orthonormal-family` 标准正交族 + `def.orthonormal-basis-algebraic` 代数标准正交基 + `def.linear-independence` 线性无关 + `def.linear-span` 线性张成 + `def.inner-product` 内积 + `def.induced-norm` 诱导范数与距离 → `thm.gram-schmidt` Gram–Schmidt 正交化

空向量组无须处理。其余情形对 $j$ 归纳。$j = 1$ 时取 $e_1 := v_1 / \|v_1\|$（$v_1 \ne 0$，因为线性无关）。

归纳步：设已作出标准正交组 $e_1, \ldots, e_{j-1}$，且它们张成 $\operatorname{span}(v_1, \ldots, v_{j-1})$。先剔除 $v_j$ 在已选方向上的分量，令

$$w_j := v_j - \sum_{i=1}^{j-1} \langle v_j, e_i \rangle\, e_i.$$

> 续见 proofs/imp.gram-schmidt.2.md
