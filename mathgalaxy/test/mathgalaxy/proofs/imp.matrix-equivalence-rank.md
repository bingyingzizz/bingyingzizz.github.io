# 先确定主元列，再用它们清除其余列
`imp.matrix-equivalence-rank` · 推出 · strong 边 · 根 `../`

`thm.rref-unique` 行简化阶梯形的存在唯一性 + `prop.elementary-factorization` 可逆矩阵的初等分解与消元求逆 + `prop.elementary-action` 初等矩阵如何作用在行与列上 → `prop.matrix-equivalence-rank` 矩阵相抵的秩判据与标准形

若 $B=PAQ$，可逆的 $Q$ 将定义域映满自身，故 $AQ$ 与 $A$ 有同一列空间。左乘 $P$ 把这个空间同构地送到 $B$ 的列空间，维数不变。由可逆矩阵的初等分解，左右乘子都可分解成初等矩阵，因而相抵可由行、列变换实现。反过来，初等矩阵的作用说明任一串变换都可写作这样的左右乘法。

> 续见 proofs/imp.matrix-equivalence-rank.2.md
