# 逐次减去正交分量并归一化
`imp.gram-schmidt` · 推出 · strong 边 · 根 `../`

`def.orthonormal-family` 标准正交族 + `def.orthonormal-basis-algebraic` 代数标准正交基 + `def.linear-independence` 线性无关 + `def.linear-span` 线性张成 + `def.inner-product` 内积 + `def.induced-norm` 诱导范数与距离 → `thm.gram-schmidt` Gram–Schmidt 正交化

由 $v_j=\sum_{i<j}\langle v_j,e_i\rangle e_i+\|w_j\|e_j$（取 $w_1=v_1$），坐标矩阵上三角且对角元严格为正，故可逆。有限维时对整组基做一遍，就得到标准正交基。

> 第 1 步「逐个消掉」正是把 $v_j$ 减去它在每个已有方向上的分量 —— 这就是「正交化」这个词的字面意思。第 2 步用线性无关保证不会归零。
