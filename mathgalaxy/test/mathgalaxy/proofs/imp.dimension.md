# 有限交换引理与无限基的有限支撑计数
`imp.dimension` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `thm.steinitz` Steinitz 交换引理 + `prop.basis-unique-expansion` 基的唯一表示判据 + `lem.infinite-cardinal-square` 无限基数的平方 + `thm.wellordering` 良序定理 + `thm.schroder-bernstein` Schröder–Bernstein 定理 → `thm.dimension` 维数良定义

在 `thm.vsbasis` 中以空集作线性无关集、全空间作生成集，即知基存在。记两组基为 $B,C$。若 $B$ 只有 $m$ 个元素，则 $C$ 不可能含有 $m+1$ 个向量，否则这些向量线性无关，与有限交换引理矛盾。因此 $C$ 有限且 $|C|\le m$，交换角色得等号。这也包括 $m=0$。

> 续见 proofs/imp.dimension.2.md
