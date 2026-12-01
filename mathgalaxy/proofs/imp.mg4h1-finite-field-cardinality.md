# 有限域的元素个数
`imp.mg4h1-finite-field-cardinality` · 推出 · strong 边 · 根 `../`

`def.characteristic` 域的特征 + `thm.dimension` 维数良定义 + `def.vs` 线性无关与基 → `thm.finite-field-cardinality` 有限域的元素个数

有限域的特征不可能为0，否则包含无限素域 $\mathbb Q$。域无零因子保证正特征是素数 $p$，素域为 $\mathbb F_p$。有限集合 $F$ 作为 $\mathbb F_p$-向量空间必有限维，取基 $e_1,\ldots,e_d$，每个元素有唯一的 $d$ 元坐标，故 $|F|=p^d$。同理任意有限扩张 $E/F$ 有 $|E|=|F|^{[E:F]}$。
