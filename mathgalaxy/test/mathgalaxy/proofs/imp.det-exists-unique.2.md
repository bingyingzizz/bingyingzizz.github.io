# 从基展开推出 Leibniz 公式，再逐项验证
`imp.det-exists-unique` · 推出 · strong 边 · 根 `../`

`prop.alternating-sign` 交错性与置换变号 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.basis-unique-expansion` 基的唯一表示判据 + `def.determinant` 行列式 → `thm.det-exists-unique` 行列式的存在唯一性

反过来，用右端定义 $D$。每个乘积从每一列取一个坐标，因而对各列分别线性。若第 $p,q$ 列相同，将 $\sigma$ 与 $\sigma\circ(p\,q)$ 配对，这是无不动点的对合。每对的乘积相同而置换符号相反，故两项相加为零，特征二时也成立。代入给定的基，只有恒等置换贡献 $1$。这就验证了存在性。
