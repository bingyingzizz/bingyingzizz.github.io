# 用帧的求值映射还原原丛
`imp.frame-associated-equivalence` · 推出 · strong 边 · 根 `../`

`def.frame-bundle` 帧丛 + `prop.associated-bundle-sections` 配丛的局部平凡化与截面 + `prop.structure-group-associated` 由转移函数粘合主丛 + `def.principal-bundle` 主丛 → `prop.frame-associated-equivalence` 帧丛与标准表示配丛互逆

把同一点上的帧看成线性同构 $u,v$，则 $uA=v$ 的唯一解为 $A=u^{-1}v$，所以每条纤维确实是右挠集。在向量丛坐标中帧是可逆矩阵 $A$，换图为 $A_i=g_{ij}A_j$，与右乘交换。这正是 `prop.structure-group-associated` 中以左乘粘合所得主丛的坐标，故帧坐标给出光滑结构和主丛平凡化，维数由可逆矩阵集为开集得到。第一同构取 $[u,v]\mapsto u(v)$，因 $(ug)(g^{-1}v)=u(v)$ 而良定义，局部逆为 $w\mapsto[s_i(b),w_i]$。第二同构取 $u\mapsto(v\mapsto[u,v])$，在 $u=s_i(b)g$ 的坐标中就是矩阵 $g$，故为光滑右等变同构。向量丛同构将帧送到复合帧，主丛同构作用于配丛的第一分量，代

> 续见 proofs/imp.frame-associated-equivalence.2.md
