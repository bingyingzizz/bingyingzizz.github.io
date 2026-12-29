# 零次集中的锥与余锥
`imp.category-into-complexes` · 推出 · strong 边 · 根 `../`

`def.category-of-complexes` 复形范畴 + `def.zero-object` 零对象 + `def.limit` 极限/余极限 → `prop.category-into-complexes` 范畴嵌入复形

按 `def.category-of-complexes`，从 $M[0]$ 到 $N[0]$ 的链映射完全由零次分量决定，任意 $M\to N$ 都可作为这个分量，故函子全忠实。

设图 $M_i$ 有极限 $L$。按 `def.limit`，对锥 $K^\bullet\to M_i[0]$，零次分量唯一地经 $u:K^0\to L$ 分解，且 $u d_K^{-1}=0$，因为与所有极限投影复合后为零。其余分量是到零对象的唯一箭头（`def.zero-object`），故得到唯一的锥分解 $K^\bullet\to L[0]$。对偶地，若余极限为 $D$，则余锥 $M_i[0]\to K^\bullet$ 给出唯一的 $v:D\to K^0$，由余极限典范箭头联合满得 $d_K^0v=0$，故经 $D[0]$ 唯一分解。空图情形也成立，因为零对象同时为始对象和终对象。
