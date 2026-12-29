# 逐阶消元与分块归纳
`imp.lu-decomposition-proof` · 推出 · strong 边 · 根 `../`

`prop.elementary-action` 初等矩阵如何作用在行与列上 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-multiplicative` 行列式的乘性 + `thm.det-exists-unique` 行列式的存在唯一性 + `def.matrix-operations` 矩阵的加法与乘法 + `prop.det-laplace` Laplace 展开 + `def.permutation-matrix` 置换矩阵 + `def.triangular-matrix` 三角矩阵 → `thm.lu-decomposition` LU 分解

**固定行置换后的唯一性。** 设 $B=PA=LU$。因 $B$ 可逆，$U$ 的各对角元均非零，否则对 $L$ 的行列式沿首行、对 $U$ 的行列式沿首列逐次展开，再用行列式乘法性可得 $\det B=0$。按三角矩阵的零条目及单位对角元条件，逐行比较乘积。假设 $U$ 的前 $i-1$ 行已确定，按 $j=1,\ldots,i-1$ 的次序由
$$l_{ij}=\frac{b_{ij}-\sum_{k<j}l_{ik}u_{kj}}{u_{jj}}$$
得到 $L$ 第 $i$ 行的主对角线左侧的各项。再由 $l_{ii}=1$ 得到
$$u_{ij}=b_{ij}-\sum_{k<i}l_{ik}u_{kj}\qquad(j\ge i).$$
从 $i=1$ 时

> 续见 proofs/imp.lu-decomposition-proof.5.md
