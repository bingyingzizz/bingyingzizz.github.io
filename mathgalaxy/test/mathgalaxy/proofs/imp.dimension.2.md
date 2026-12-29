# 有限交换引理与无限基的有限支撑计数
`imp.dimension` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `thm.steinitz` Steinitz 交换引理 + `prop.basis-unique-expansion` 基的唯一表示判据 + `lem.infinite-cardinal-square` 无限基数的平方 + `thm.wellordering` 良序定理 + `thm.schroder-bernstein` Schröder–Bernstein 定理 → `thm.dimension` 维数良定义

一组基有限时另一组也有限，所以以下设两基都无限。由基的唯一表示判据，每个 $b\in B$ 有唯一的 $C$-展开，记非零系数对应的有限支撑为 $S_b\subseteq C$。若某 $c\in C$ 不在任何 $S_b$ 内，则整个 $B$ 都落在 $\operatorname{span}(C\setminus\{c\})$ 中。因 $B$ 生成 $V$，$c$ 也是 $C\setminus\{c\}$ 中向量的线性组合。这个展开中 $c$ 的系数为零，与 $c=1c$ 是 

> 续见 proofs/imp.dimension.3.md
