# 按元素归属检验原像与集合运算相容
`imp.preimage-operations` · 推出 · strong 边 · 根 `../`

`def.preimage` 像与原像 + `def.union-inter` 并集与交集 + `def.diff-complement` 差集与补集 + `ax.ext` 外延公理 → `prop.preimage-operations` 原像保持并、交与补

由 `def.preimage` 与 `def.union-inter`，对任意 $x\in X$，$x\in f^{-1}(\bigcup_i B_i)$ 等价于存在 $i$ 使 $f(x)\in B_i$，也即存在 $i$ 使 $x\in f^{-1}(B_i)$。这正是 $x\in\bigcup_i f^{-1}(B_i)$。当指标集为空时，存在条件恒假，等式两边都是空集。

同理，$x\in f^{-1}(\bigcap_i B_i)$ 等价于对所有 $i$ 有 $f(x)\in B_i$，即 $x\in\bigcap_i f^{-1}(B_i)$。指标集为空时，全称条件恒真，两边都是 $X$。

最后，$x\in f^{-1}(B\setminus D)$ 等价于 $f(x)\in B$ 且 $f(x)\notin D$，这又等价于 $x\in f^{-1}(B)\setminus f^{-1}(D)$。取 $B=Y$ 并利用 $f^{-1}(Y)=X$，即得补集公式。各式均由 `ax.ext` 成立。
