# 逐次减去正交分量并归一化
`imp.gram-schmidt` · 推出 · strong 边 · 根 `../`

`def.orthonormal-family` 标准正交族 + `def.orthonormal-basis-algebraic` 代数标准正交基 + `def.linear-independence` 线性无关 + `def.linear-span` 线性张成 + `def.inner-product` 内积 + `def.induced-norm` 诱导范数与距离 → `thm.gram-schmidt` Gram–Schmidt 正交化

1. 对 $k<j$，由第一变元线性，$\langle w_j,e_k\rangle=\langle v_j,e_k\rangle-\sum_{i<j}\langle v_j,e_i\rangle\delta_{ik}=0$。
2. **$w_j \ne 0$**：否则 $v_j \in \operatorname{span}(e_1, \ldots, e_{j-1}) = \operatorname{span}(v_1, \ldots, v_{j-1})$，与线性无关矛盾。
3. 现在可取 $e_j=w_j/\|w_j\|$。于是 $e_j$ 与前面的都正交，且 $\|e_j\| = 1$。
4. **张成不变**：$v_j \in \operatorname{span}(e_1, \ldots, e_j)$ 与 

> 续见 proofs/imp.gram-schmidt.3.md
