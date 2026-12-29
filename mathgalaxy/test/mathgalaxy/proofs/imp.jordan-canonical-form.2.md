# 根子空间分解 + 幂零块 $\implies$ Jordan 标准形
`imp.jordan-canonical-form` · 推出 · strong 边 · 根 `../`

`thm.primary-decomposition` 根子空间分解 + `thm.vsbasis` 基扩充定理 + `def.quotient-vs` 商空间 → `thm.jordan-canonical-form` Jordan 标准形

在最高层商空间中取基并选代表集 $B_s\subset K_s$。若已有 $B_j$ 代表第 $j$ 层的一组商基，则 $NB_j$ 在下一层商中的像线性无关。由基扩充定理将这些像扩充为商基，保留 $NB_j$ 本身作为已有部分的代表，只对新增基向量另选代表，得到 $B_{j-1}$。如此降至第一层。

> 续见 proofs/imp.jordan-canonical-form.3.md
