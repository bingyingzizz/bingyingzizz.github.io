# 交替删点算子的平方为零
`imp.simplicial-boundary-square` · 推出 · strong 边 · 根 `../`

`def.simplicial-boundary` 边缘算子 + `def.chain-group` 链群 + `def.simplicial-complex` 单纯复形 → `prop.simplicial-boundary-square` 单纯边缘的平方为零

单纯复形对取面封闭，从正维单形删去一个顶点后仍得到复形中的面。链群以单形为自由生成元，因此交替删点公式唯一地线性延拓为群同态，验证平方为零也只需在生成元上进行。

$p\le1$ 时直接用 $\partial_0=0$。若 $p\ge2$，固定要删的两个原顶点 $v_i,v_j$，其中 $i<j$。先删 $v_i$，则 $v_j$ 的新编号为 $j-1$，总符号为 $(-1)^{i+j-1}$。先删 $v_j$，则 $v_i$ 仍为第 $i$ 个，总符号为 $(-1)^{i+j}$。两次所得的有序面相同，即删面映射满足 $d_{j-1}d_i=d_i d_j$。两项相消，每项恰属于这样的一对，故 $\partial_{p-1}\partial_p =0$。把次数换成 $p+1$ 即得像包含在核中。
