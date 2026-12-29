# 有限交换引理与无限基的有限支撑计数
`imp.dimension` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `thm.steinitz` Steinitz 交换引理 + `prop.basis-unique-expansion` 基的唯一表示判据 + `lem.infinite-cardinal-square` 无限基数的平方 + `thm.wellordering` 良序定理 + `thm.schroder-bernstein` Schröder–Bernstein 定理 → `thm.dimension` 维数良定义

良序化两基，把 $c$ 送到首个满足 $c\in S_b$ 的 $b$ 和它在 $S_b$ 中按 $C$ 的良序排列的序号。这对数据属于 $B\times\mathbb N$，且唯一确定 $c$，故有单射 $C\hookrightarrow B\times\mathbb N$。由于无限良序集包含一列互异元素，由无限基数的平方公式 $|B\times\mathbb N|\le |B|^2=|B|$。对调两基得到反向单射，再用 Schröder–Bernstein 定理，故维数与基的选择无

> 续见 proofs/imp.dimension.5.md
