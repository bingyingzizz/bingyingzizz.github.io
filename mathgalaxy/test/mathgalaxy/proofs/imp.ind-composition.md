# 在生成余极限等价关系的箭头上检验代表
`imp.ind-composition` · 推出 · strong 边 · 根 `../`

`def.ind-object` Ind-对象 + `def.limit` 极限/余极限 + `prop.set-top-ab-complete` Set、Top、Ab 的完备性 + `def.category` 范畴 → `prop.ind-composition` Ind-对象态射的复合

由 `prop.set-top-ab-complete`，集合的小余极限是各项的不交并按图中箭头生成的等价关系所取的商。所以要证明一个赋值与代表无关，只需比较由图中一条箭头联系的两个代表。

**与 $b$ 的选取无关。** 固定 $a:X_i\to Y_j$，设 $t:Z_k\to Z_{k'}$ 是 $Z$ 的过渡态射。代表 $b$ 与 $tb$ 分别给出 $ba$ 与 $tba$，两者在 $\varinjlim_k\operatorname{Hom}_{\mathcal C}(X_i,Z_k)$ 中同类。

**与 $a$ 的选取无关。** 设 $s:Y_j\to Y_{j'}$ 是 $Y$ 的过渡态射，比较代表 $a$ 与 $sa$。取 $\psi_{j'}$ 的代表 $c:Y_{j'}\to Z_k$。由 $\psi$ 的相容性，$cs$ 代表 $\psi_j$。用 $a$ 与 $cs$ 计算得到 $csa$ 的类，用 $sa$ 与 $c$ 计算得到同一个类。

> 续见 proofs/imp.ind-composition.2.md
