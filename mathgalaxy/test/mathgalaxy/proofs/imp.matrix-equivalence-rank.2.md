# 先确定主元列，再用它们清除其余列
`imp.matrix-equivalence-rank` · 推出 · strong 边 · 根 `../`

`thm.rref-unique` 行简化阶梯形的存在唯一性 + `prop.elementary-factorization` 可逆矩阵的初等分解与消元求逆 + `prop.elementary-action` 初等矩阵如何作用在行与列上 → `prop.matrix-equivalence-rank` 矩阵相抵的秩判据与标准形

由行简化阶梯形定理，化简后恰有 $r$ 个主元列，依次是前 $r$ 个标准基向量。把它们依次移至最左侧，剩余每列在第 $r$ 行以下全为零。用这 $r$ 列的适当倍数逐项消去其余列，即得标准形。两矩阵若同秩，都能化为同一标准形，逆转第二串变换即可互化。
