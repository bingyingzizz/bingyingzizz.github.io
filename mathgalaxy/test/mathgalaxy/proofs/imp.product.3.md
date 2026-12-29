# 二元并、有序对、幂集与分离 $\implies A \times B$ 存在
`imp.product` · 推出 · strong 边 · 根 `../`

`thm.binunion` 二元并存在 + `def.cartesian-product` 笛卡尔积 + `prop.ordered-pair-equality` 有序对相等判据 + `prop.power-set-existence` 幂集的存在与唯一性 + `ax.sep` 分离公理模式 + `ax.ext` 外延公理 → `thm.product` 笛卡尔积存在

若 $A,B$ 都非空，取 $a\in A$ 和 $b\in B$，则 $(a,b)\in A\times B$，积非空。反之，积若有元素，它就是某个 $(a,b)$，其中 $a\in A$、$b\in B$，所以两个因子都非空。∎

> 这个证明展示了一个典型套路：先用幂集「造一个足够大的容器」，再用分离公理模式「筛出真正想要的东西」。
